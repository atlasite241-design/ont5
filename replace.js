import fs from 'fs';

const files = [
    'c:/Users/BABA/Desktop/OCB/components/SearchDialog.tsx',
    'c:/Users/BABA/Desktop/OCB/components/DataTable.tsx'
];

files.forEach(f => {
    const content = fs.readFileSync(f, 'utf8');
    const newContent = content.split('<span className="text-red-500 font-bold">x</span>')
                              .join('<span>ONT<span className="text-red-500 font-bold">0</span></span>');
    fs.writeFileSync(f, newContent, 'utf8');
});

console.log('Replaced all x with ONT0 successfully!');
