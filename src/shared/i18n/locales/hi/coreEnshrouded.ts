import type { coreEnshrouded as source } from '../es/coreEnshrouded'
import type { Translation } from '../../types'

export const coreEnshrouded: Translation<typeof source> = {
  'core.en.pickMod.title': 'मॉड की वह फ़ाइल जिसे आप इंस्टॉल करना चाहते हैं',
  'core.en.pickMod.button': 'इसे इंस्टॉल करें',
  'core.en.pickMod.filter': 'Enshrouded मॉड (.dll, .zip)',
  'core.en.worldNameChars': 'दुनिया के नाम में सिर्फ़ अक्षर, संख्याएँ, स्पेस, बिंदु और हाइफ़न हो सकते हैं।',
  'core.en.install.downloading': 'Steam से Enshrouded डाउनलोड हो रहा है (पहली बार लगभग 8.8 GB)',
  'core.en.missingExe':
    'सर्वर की एग्ज़िक्यूटेबल फ़ाइल नहीं है। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें।',
  'core.en.portOpenSilent':
    'सर्वर का पोर्ट खुला है, पर वह अभी जवाब नहीं दे रहा। आमतौर पर वह अभी दुनिया लोड कर रहा होता है।',
  'core.en.notListed':
    'आपके पते पर Steam में कोई Enshrouded सर्वर दर्ज नहीं है। अगर आपने इसे अभी-अभी शुरू किया है, तो एक मिनट दें: दर्ज होने का काम सर्वर ख़ुद बाहर की ओर करता है और इसमें थोड़ा समय लगता है। असली जाँच यही है कि किसी दूसरे नेटवर्क से कोई जुड़े।',
  'core.en.log.ready': 'दुनिया लोड हो गई। सर्वर अब खिलाड़ियों को आने दे रहा है।',
  'core.en.log.difficulty': 'इस्तेमाल हो रही कठिनाई: {preset}।',
  'core.en.log.saving': 'दुनिया सेव हो रही है…',
  'core.en.log.stopping': 'सर्वर बंद हो रहा है और दुनिया सेव हो रही है…',
  'core.en.log.joined': 'कोई सर्वर में आया।',
  'core.en.log.left': 'कोई सर्वर से चला गया।',
  'core.en.log.versionMismatch':
    'किसी ने सर्वर से अलग गेम वर्शन के साथ जुड़ने की कोशिश की। उसे Steam पर Enshrouded अपडेट करना होगा, या सर्वर अपडेट करना होगा।',
  'core.en.log.full': 'सर्वर भरा हुआ है: किसी ने जुड़ने की कोशिश की पर जगह नहीं थी।',
  'core.en.log.steamLost':
    'सर्वर का Steam से कनेक्शन टूट गया है। जब तक यह वापस नहीं आता, बाहर का कोई भी इसे गेम की सूची में नहीं पाएगा।',
  'core.en.log.modFound': 'मॉड मिला: {mod}',
  'core.en.log.modLoading': 'मॉड {mod} लोड हो रहा है…',
  'core.en.log.modActive': 'मॉड {mod} चल रहा है।',
  'core.en.log.modMismatch':
    'मॉड {mod} Enshrouded के इस वर्शन से मेल नहीं खाता और इसका कुछ हिस्सा काम नहीं करेगा। देखें कि इसके लेखक ने नया वर्शन प्रकाशित किया है या नहीं।',
  'core.en.log.loader': 'मॉड लोडर Shroudtopia चल रहा है।',
  'core.en.diag.earlyStopTitle': 'शुरू होते समय इसे रोक दिया गया',
  'core.en.diag.earlyStopDetail':
    'बंद करने का आदेश सर्वर के दुनिया लोड करने से पहले आ गया, इसलिए उसे सेव करने का समय नहीं मिला। अगर आपने इसे अभी-अभी शुरू किया था तो कुछ नहीं खोया; अगर इस पर कुछ समय से खेला जा रहा था, तो आख़िरी बैकअप रीस्टोर करें।',
  'core.en.diag.portTitle': 'पोर्ट पहले से इस्तेमाल में है',
  'core.en.diag.portDetail':
    'कोई दूसरा प्रोग्राम सर्वर का पोर्ट इस्तेमाल कर रहा है। पोर्ट कॉन्फ़िगरेशन → कनेक्शन में बदलें या उसे इस्तेमाल करने वाली चीज़ बंद करें।',
  'core.en.diag.vcredistTitle': 'Windows का एक कंपोनेंट नहीं है',
  'core.en.diag.vcredistDetail':
    'Enshrouded को Microsoft का Visual C++ Redistributable चाहिए, और वह इंस्टॉल नहीं है। यह Microsoft की वेबसाइट से मुफ़्त डाउनलोड होता है; उसके बाद सर्वर फिर से शुरू करें।',
  'core.en.diag.memoryTitle': 'कंप्यूटर की मेमोरी ख़त्म हो गई',
  'core.en.diag.memoryDetail':
    'Enshrouded काफ़ी माँगता है: कम से कम 6 GB खाली और आराम से चलने के लिए 12। जो बंद कर सकें बंद करें —दूसरे सर्वर भी— और इसे फिर से शुरू करें।',
  'core.en.diag.steamTitle': 'Steam से कनेक्ट नहीं हो सका',
  'core.en.diag.steamDetail':
    'Enshrouded सर्वर को मिलने के लिए Steam से बात करनी होती है। इंटरनेट कनेक्शन जाँचें और देखें कि फ़ायरवॉल इसे रोक तो नहीं रहा।',
  'core.en.diag.unknownTitle': 'सर्वर अचानक बंद हो गया',
  'core.en.diag.unknownDetail':
    'एग्ज़िट कोड {code}। क्या हुआ, यह देखने के लिए कंसोल की आख़िरी पंक्तियाँ देखें।',
  'core.en.log.saved': 'दुनिया सेव हो गई।',
  'core.en.loader.noAsset':
    'Shroudtopia के नवीनतम प्रकाशन में फ़ाइलों वाला पैकेज नहीं है। बाद में कोशिश करें।',
  'core.en.loader.unzipping': 'लोडर अनज़िप हो रहा है',
  'core.en.loader.badPackage':
    'Shroudtopia के पैकेज में लोडर वहाँ नहीं है जहाँ उम्मीद थी। सर्वर की किसी चीज़ को नहीं छुआ गया।',
  'core.en.mod.badFile':
    'Enshrouded का मॉड एक .dll फ़ाइल होता है, या उसे रखने वाली .zip। यह इनमें से कुछ भी नहीं है।',
  'core.en.mod.noDll':
    'इस पैकेज में कोई .dll नहीं है, और Shroudtopia वही लोड करता है। जाँचें कि यह सर्वर का मॉड है, कुछ और नहीं।',
  'core.en.mod.noVersion': 'बिना वर्शन',
  'core.en.onlyEnshrouded': 'यह काम सिर्फ़ Enshrouded सर्वर के लिए है।',
  'core.en.mod.missingOnDisk': 'यह सर्वर फ़ोल्डर में नहीं है। क्या इसे हाथ से हटाया गया?',
  'core.en.mod.manual': 'हाथ से जोड़ा गया',
  'core.en.mod.manualHelp':
    'इसे आपने ख़ुद फ़ोल्डर में रखा है, यहाँ से नहीं। सर्वर फिर भी इसे लोड करेगा, पर ऐप इसे बंद नहीं कर सकता और न हटा सकता है।',
  'core.en.world.exists': '{name} नाम की दुनिया पहले से है।',
  'core.en.world.missing': 'दुनिया {name} मौजूद नहीं है।',
  'core.en.world.deleteActive':
    'जिस दुनिया में आप खेल रहे हैं, उसे हटाया नहीं जा सकता। पहले किसी दूसरी पर जाएँ।',
  'core.en.mods.removeModsFirst': 'पहले मॉड हटाएँ: Shroudtopia के बिना कोई भी लोड नहीं होगा।',
  'core.en.mods.installingLoader': 'मॉड लोडर Shroudtopia इंस्टॉल हो रहा है',
  'core.en.mods.checking': 'पैकेज जाँचा जा रहा है',
  'core.en.mods.exists': '{mod} नाम का मॉड पहले से इंस्टॉल है।',
  'core.en.mods.notHere': 'वह मॉड इस सर्वर पर नहीं है।',
}
