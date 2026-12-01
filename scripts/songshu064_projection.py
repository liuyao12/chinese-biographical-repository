"""Project the fixed Song shu 64 reception while retaining raw character positions."""
import re

try:
    from .sanguozhi_early_wu_layers import shown
except ImportError:
    from sanguozhi_early_wu_layers import shown


def project_line(line, offset=0):
    """Remove editorial wrappers and notes from one source line."""
    base = len(line) - len(line.lstrip('　'))
    start = base
    end = len(line)
    if line[start:] == '{{quote|':
        return '', []
    if line.endswith('}}') and line.count('}}') > line.count('{{'):
        end -= 2
    pieces = []
    positions = []
    for note in re.finditer(r'<ref(?:\s[^>]*)?>.*?</ref>', line[base:end]):
        left, right = (base + index for index in note.span())
        piece, where = shown(line[start:left], offset + start)
        pieces.append(piece)
        positions.extend(where)
        start = right
    piece, where = shown(line[start:end], offset + start)
    pieces.append(piece)
    positions.extend(where)
    text = ''.join(pieces)
    # An extra template closer in the fixed Ding Kuang paragraph is editorial markup.
    duplicate_closer = '{{ProperNoun|承天}}}議曰'
    if duplicate_closer in line:
        raw_position = offset + line.index(duplicate_closer) + len('{{ProperNoun|承天}}')
        display_position = positions.index(raw_position)
        text = text[:display_position] + text[display_position + 1:]
        positions.pop(display_position)
    assert '<ref' not in text and '</ref>' not in text
    assert ''.join(line[i - offset] for i in positions) == text
    return text, positions
