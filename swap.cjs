const fs = require('fs');
const file = 'c:/Users/BABA/Desktop/OCB/components/SettingsPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

const sec2Match = content.indexOf('{/* SECTION 2: CONFIGURATION SYSTEME');
const sepMatch = content.indexOf('<div className="w-full h-px bg-white/5 max-w-5xl mx-auto my-4"></div>');
const sec1Match = content.indexOf('{/* SECTION 1: MON COMPTE');
const endMatch = content.lastIndexOf('</div>\n    </div>\n  );\n};');
if (endMatch === -1) {
    // try crlf
    const endMatchCrlf = content.lastIndexOf('</div>\r\n    </div>\r\n  );\r\n};');
    if (endMatchCrlf !== -1) {
        console.log("Found CRLF ending");
    } else {
        console.error('End not found');
        process.exit(1);
    }
}

const endPos = content.lastIndexOf('</div>', content.lastIndexOf('</div>', content.lastIndexOf('</div>') - 1) - 1);
// Wait, the end of Section 1 is just the end of the flex-col container.
// We can just split by "        {/* SECTION 1: MON COMPTE "
const parts1 = content.split('{/* SECTION 2: CONFIGURATION SYSTEME (Moved Top) */}');
const parts2 = parts1[1].split('{/* SECTION 1: MON COMPTE (Moved Bottom) */}');

const header = parts1[0];
const section2AndSep = parts2[0]; // has section 2 and the separator
const section1AndFooter = parts2[1];

// Let's split section1 and footer
const lastDivs = section1AndFooter.lastIndexOf('    </div>\n  );\n};');
const footerMatch = lastDivs !== -1 ? lastDivs : section1AndFooter.lastIndexOf('    </div>\r\n  );\r\n};');

const section1 = section1AndFooter.substring(0, footerMatch);
const footer = section1AndFooter.substring(footerMatch);

// Swap: header + section1 + separator + section 2 + footer
// Wait, the separator is at the end of section2AndSep.
const sepSplit = section2AndSep.lastIndexOf('<div className="w-full h-px');
const section2 = section2AndSep.substring(0, sepSplit);
const separator = section2AndSep.substring(sepSplit);

const newContent = header + 
                   '{/* SECTION 1: MON COMPTE (Moved Top) */}' + section1 + 
                   separator + 
                   '{/* SECTION 2: CONFIGURATION SYSTEME (Moved Bottom) */}\n' + section2 + 
                   footer;

fs.writeFileSync(file, newContent, 'utf8');
console.log('Swapped successfully!');
