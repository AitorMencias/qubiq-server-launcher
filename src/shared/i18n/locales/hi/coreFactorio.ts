import type { coreFactorio as source } from '../es/coreFactorio'
import type { Translation } from '../../types'

export const coreFactorio: Translation<typeof source> = {
  'core.fa.trim.removing': 'जो सर्वर को दिखाना नहीं होता, वह हटाया जा रहा है ({size} MB)',
  'core.fa.map.generating': 'मैप बनाया जा रहा है',
  'core.fa.map.failed': 'Factorio मैप नहीं बना पाया। सर्वर का लॉग देखें।',
  'core.fa.log.ready': 'सर्वर तैयार है: अब जुड़ा जा सकता है।',
  'core.fa.log.saving': 'गेम सेव हो रहा है…',
  'core.fa.log.badPassword': '{user} ने सही पासवर्ड के बिना जुड़ने की कोशिश की।',
  'core.fa.log.authFailed': '{user} Factorio खाते की जाँच में पास नहीं हुआ।',
  'core.fa.log.refused': '{user} का कनेक्शन अस्वीकार किया गया ({reason})।',
  'core.fa.log.stopping': 'सर्वर रोका जा रहा है…',
  'core.fa.diag.portTitle': 'पोर्ट पहले से इस्तेमाल में है',
  'core.fa.diag.portDetail':
    'कोई दूसरा प्रोग्राम सर्वर का पोर्ट इस्तेमाल कर रहा है। पोर्ट कॉन्फ़िगरेशन → कनेक्शन में बदलें या उसे इस्तेमाल करने वाली चीज़ बंद करें।',
  'core.fa.diag.versionTitle': 'सेव इंस्टॉल किए गए वर्शन से मेल नहीं खाता',
  'core.fa.diag.versionDetail':
    'नए वर्शन से सेव किया गया गेम पुराने वर्शन से नहीं खुल सकता। कॉन्फ़िगरेशन → वर्शन से अपने पहले वाले वर्शन पर लौटें।',
  'core.fa.diag.lockTitle': 'इस फ़ोल्डर का इस्तेमाल पहले से कोई दूसरा Factorio कर रहा है',
  'core.fa.diag.lockDetail': 'चल रहा सर्वर बंद करें और इसे फिर से शुरू करें।',
  'core.fa.diag.missingTitle': 'इस सर्वर का गेम नहीं है',
  'core.fa.diag.missingDetail':
    'यह सर्वर जिस Factorio का इस्तेमाल करता है, वह नहीं है। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें।',
  'core.fa.diag.cleanTitle': 'सर्वर बंद हो गया',
  'core.fa.diag.cleanDetail': 'यह गेम सेव करके सामान्य रूप से बंद हुआ।',
  'core.fa.diag.unknownTitle': 'सर्वर अचानक बंद हो गया',
  'core.fa.diag.unknownDetail':
    'यह कोड {code} के साथ बंद हुआ। कंसोल की आख़िरी पंक्तियाँ आमतौर पर कारण बताती हैं।',
  'core.fa.passwordShort': 'पासवर्ड कम से कम {min} अक्षरों का होना चाहिए।',
  'core.fa.needSpaceAge': 'मैप बनाने से पहले बताना होगा कि सर्वर में Space Age है या नहीं।',
  'core.fa.needFolder': 'बताना होगा कि Factorio किस फ़ोल्डर से कॉपी करना है।',
  'core.fa.needAccount': 'बताना होगा कि Factorio किस Steam खाते से डाउनलोड करना है।',
  'core.fa.unknownFolder': 'पता नहीं कि Factorio किस फ़ोल्डर से कॉपी करना है।',
  'core.fa.install.copying': 'आपके पास पहले से मौजूद इंस्टॉलेशन से Factorio कॉपी हो रहा है',
  'core.fa.install.downloading': 'Steam से Factorio डाउनलोड हो रहा है (लगभग 5 GB)',
  'core.fa.install.preparing': 'सर्वर तैयार हो रहा है',
  'core.fa.noSpaceAge':
    'इस Steam खाते में Space Age नहीं है, इसलिए सर्वर इसका इस्तेमाल नहीं कर सकता। सर्वर बिना Space Age के बनाएँ।',
  'core.fa.install.trimming': 'जो सर्वर को नहीं चाहिए, वह हटाया जा रहा है',
  'core.fa.rconSilent': 'सर्वर चल रहा है, पर कंसोल को जवाब नहीं देता।',
  'core.fa.notResponding': 'जवाब नहीं दे रहा।',
  'core.fa.log.saved': 'गेम सेव हो गया।',
  'core.fa.mods.noRelease': 'मॉड {mod} का कोई प्रकाशित वर्शन नहीं है।',
  'core.fa.mods.baseIsGame': 'base मॉड ख़ुद गेम है: इसे हटाया नहीं जा सकता।',
  'core.fa.login.badCredentials': 'factorio.com यह यूज़रनेम और पासवर्ड स्वीकार नहीं करता।',
  'core.fa.login.error': 'factorio.com ने एक त्रुटि के साथ जवाब दिया ({status})।',
  'core.fa.login.noToken': 'factorio.com ने कोई टोकन नहीं लौटाया।',
  'core.fa.onlyFactorio': 'यह काम सिर्फ़ Factorio सर्वर के लिए है।',
  'core.fa.autosave.missing': 'ऑटोसेव {name} मौजूद नहीं है।',
  'core.fa.save.inUse': 'सर्वर यही सेव चला रहा है: इसे हटाया नहीं जा सकता।',
  'core.fa.mod.whoMissing': 'बताना होगा कि किसे।',
  'core.fa.mod.notConnected': '{player} जुड़ा हुआ नहीं है।',
  'core.fa.library.notFactorio':
    'उस फ़ोल्डर में Factorio नहीं है। यह वह होना चाहिए जिसमें “bin” और “data” हों (जैसे ...\\steamapps\\common\\Factorio, ऐप {appId} का)।',
  'core.fa.defaultDescription': '{name} का सर्वर',
  'core.fa.trim.saved': '{size} MB बचाए गए',
}
