import zipfile, xml.etree.ElementTree as ET, io
z = zipfile.ZipFile('e:/my personal projects/duostudy/DuoStudy_Build_Guide.docx')
xml_content = z.read('word/document.xml')
root = ET.fromstring(xml_content)
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
text = [node.text for node in root.findall('.//w:t', ns) if node.text]
with io.open('guide.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(text))
