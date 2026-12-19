import unittest
from scripts.paternal_ids import father_links, matches, path_for, plan, resolve_path
from scripts.person_ids import SUFFIX_CHARS

A, B, C, D = 'aaa_bbb_ccc', 'bbb_ccc_ddd', 'ccc_ddd_eee', 'ddd_eee_fff'


def father(child, parent, aid='f', **qualifiers):
    return dict(id=aid, subject_person_id=child, object_person_id=parent,
                predicate='father', status='source_attested', qualifiers=qualifiers,
                evidence=[dict(chapter_id='c', paragraph_id='p', quote='父某')])


class PaternalIds(unittest.TestCase):
    def test_attach_two_subtrees_preserves_slots_and_gaps(self):
        people = {A, A+'_A', B, B+'_B', B+'_*A', C, C+'_A', D}
        links = {B:father(B,A), C:father(C,B), D:father(D,A)}
        result = plan(people, links, reserved={A+'_B'}, retired={A+'_CA'})
        self.assertEqual(result, {B:A+'_D', B+'_B':A+'_DB', B+'_*A':A+'_D*A',
                                  C:A+'_DA', C+'_A':A+'_DAA', D:A+'_E'})
        revised = {result.get(k,k) for k in people}
        remapped = {result[k]:father(result[k],result.get(a['object_person_id'],a['object_person_id']))
                    for k,a in links.items()}
        self.assertEqual(plan(revised, remapped, retired=result), {})

    def test_new_father_supersedes_gap_and_moves_children(self):
        child = A+'_*A'
        self.assertEqual(plan({A,A+'_A',child,child+'C'}, {child:father(child,A+'_A')}),
                         {child:A+'_AA',child+'C':A+'_AAC'})

    def test_namespaces_and_non_latin_suffix(self):
        siblings = {A+'_'+c for c in SUFFIX_CHARS[:26]}
        self.assertEqual(plan(siblings|{A,B},{B:father(B,A)}), {B:A+'_Γ'})
        self.assertTrue(matches(A+'_ΓΔ',A+'_Γ'))
        self.assertFalse(matches(A+'_ΓΔ',A))
        self.assertFalse(matches(A+'_*A',A))
        with self.assertRaises(ValueError):
            plan({A,B}|{A+'_'+c for c in SUFFIX_CHARS}, {B:father(B,A)})

    def test_only_direct_uncontested_links(self):
        rows = [father(B,A),father(B,C,'other'),father(D,A,'unknown'),
                father(C,A,'maternal',lineage='maternal'),
                father(C,D,'excluded',adopted_for_family_tree=False),
                dict(father(C,B,'adoption'), predicate='adoptive_father')]
        chapters = [{'annotation':{'unresolved_relation_identity_groups':[{'assertion_ids':['unknown']}]}}]
        self.assertEqual(father_links(rows,[],chapters), ({},{B:[A,C]}))
        self.assertEqual(father_links(rows,[{'excluded_assertion_ids':['other']}],chapters),
                         ({B:rows[0]},{}))

    def test_assembly_and_registry_reuse_the_same_id(self):
        assembly = {'members':[dict(person_id=A+'_B',source_person_ids=[B])]}
        self.assertEqual(plan({A,B,B+'_D',C},{B:father(B,A),C:father(C,B)},[assembly]),
                         {B:A+'_B',B+'_D':A+'_BD',C:A+'_BA'})

    def test_bad_edges_fail_closed(self):
        with self.assertRaises(ValueError):
            plan({A,B},{A:father(A,B),B:father(B,A)})
        with self.assertRaises(ValueError):
            plan({A},{A:father(A,B)})
        with self.assertRaises(ValueError):
            plan({A,B},{B:father(B,A)},retired={A})

    def test_reference_only_and_bound_to_source(self):
        a = father(B,A)
        p = path_for(a)
        paragraphs = {'p':('c',{'text':'父某。'})}
        self.assertNotIn('quote', p['evidence'][0])
        self.assertEqual(resolve_path(B,p,{'f':a},paragraphs)['evidence'][0]['quote'],'父某。')
        with self.assertRaises(ValueError):
            resolve_path(B,p,{'f':a},{'p':('c',{'text':'叔某。'})})
        p['evidence'][0]['paragraph_id'] = 'another'
        with self.assertRaises(ValueError):
            resolve_path(B,p,{'f':a},paragraphs)
