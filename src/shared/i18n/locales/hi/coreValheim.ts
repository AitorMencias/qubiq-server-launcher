import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars': 'दुनिया के नाम में सिर्फ़ अक्षर, संख्याएँ, स्पेस, बिंदु और हाइफ़न हो सकते हैं।',
  'core.vh.passwordInName': 'पासवर्ड सर्वर के नाम में नहीं हो सकता: नाम देखने वाला हर व्यक्ति उसे जान जाएगा।',
  'core.vh.install.downloading': 'Steam से Valheim डाउनलोड हो रहा है (पहली बार लगभग 2 GB)',
  'core.vh.missingExe':
    'सर्वर की एग्ज़िक्यूटेबल फ़ाइल नहीं है। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें।',
  'core.vh.queryPortBusy':
    'पोर्ट {query}, जिससे Valheim हमेशा सर्वर के बारे में पूछे गए सवालों का जवाब देता है, व्यस्त है। यह गेम पोर्ट ({port}) के बाद वाला है और अलग से नहीं बदला जा सकता: कॉन्फ़िगरेशन → कनेक्शन में कोई दूसरा गेम पोर्ट चुनें।',
  'core.vh.gamePortClosed': 'सर्वर का गेम पोर्ट खुला नहीं है।',
  'core.vh.notListed':
    'आपके पते पर Steam में कोई Valheim सर्वर दर्ज नहीं है। अगर आपने “Steam की सार्वजनिक सर्वर सूची में दिखाएँ” नहीं चुना है, तो यह सामान्य है: यह जाँच सिर्फ़ प्रकाशित सर्वरों पर काम करती है। असली जाँच यही है कि किसी दूसरे नेटवर्क से कोई जुड़े।',
  'core.vh.log.ready': 'दुनिया लोड हो गई। सर्वर अब खिलाड़ियों को आने दे रहा है।',
  'core.vh.log.joinCode': 'क्रॉसप्ले से जुड़ने का कोड: {code}',
  'core.vh.log.joined': 'कोई आया (Steam {id})',
  'core.vh.log.left': 'कोई चला गया (Steam {id})',
  'core.vh.log.bepinex': 'मॉड लोडर BepInEx {version} चल रहा है।',
  'core.vh.log.badDifficulty':
    'गेम चुनी गई कठिनाई ({value}) नहीं समझ पाया। दुनिया की जो कठिनाई थी, वही रहेगी।',
  'core.vh.log.vcredist':
    'Windows में Microsoft का Visual C++ कंपोनेंट नहीं है, जो Valheim को क्रॉसप्ले के लिए चाहिए। इसे Microsoft की वेबसाइट से इंस्टॉल करें और सर्वर फिर से शुरू करें।',
  'core.vh.diag.vcredistTitle': 'Windows का एक कंपोनेंट नहीं है',
  'core.vh.diag.vcredistDetail':
    'Valheim को क्रॉसप्ले के लिए Microsoft का Visual C++ Redistributable चाहिए। यह Microsoft की वेबसाइट से मुफ़्त डाउनलोड होता है; उसके बाद सर्वर फिर से शुरू करें।',
  'core.vh.diag.portTitle': 'पोर्ट पहले से इस्तेमाल में है',
  'core.vh.diag.portDetail':
    'कोई दूसरा प्रोग्राम सर्वर का पोर्ट इस्तेमाल कर रहा है, या उसके बाद वाला, जिसे Valheim क्वेरी के लिए इस्तेमाल करता है। पोर्ट कॉन्फ़िगरेशन → कनेक्शन में बदलें या उसे इस्तेमाल करने वाली चीज़ बंद करें।',
  'core.vh.diag.vcredistExit':
    'Valheim को क्रॉसप्ले के लिए Microsoft का Visual C++ Redistributable चाहिए, और वह इंस्टॉल नहीं है। यह Microsoft की वेबसाइट से मुफ़्त डाउनलोड होता है। तब तक आप कॉन्फ़िगरेशन → सेटिंग्स में क्रॉसप्ले बंद कर सकते हैं।',
  'core.vh.diag.memoryTitle': 'कंप्यूटर की मेमोरी ख़त्म हो गई',
  'core.vh.diag.memoryDetail':
    'Valheim ज़्यादा नहीं माँगता, पर अगर दूसरे सर्वर या ख़ुद गेम खुला हो, तो जगह न बचे ऐसा हो सकता है। कुछ बंद करें और इसे फिर से शुरू करें।',
  'core.vh.diag.crashedTitle': 'सर्वर विफल हो गया',
  'core.vh.diag.crashedDetail':
    'आंतरिक त्रुटि के कारण गेम बंद हो गया। अगर फिर से हो, तो इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें: यह सब कुछ दोबारा डाउनलोड किए बिना फ़ाइलें जाँचता है।',
  'core.vh.diag.unknownTitle': 'सर्वर अचानक बंद हो गया',
  'core.vh.diag.unknownDetail':
    'एग्ज़िट कोड {code}। क्या हुआ, यह देखने के लिए कंसोल की आख़िरी पंक्तियाँ देखें।',
  'core.vh.log.saved': 'दुनिया सेव हो गई।',
  'core.vh.ts.unreachable': 'Thunderstore से जानकारी नहीं मिल सकी: {message}',
  'core.vh.ts.clientOnly':
    'इसके लेखक ने इसे क्लाइंट मॉड बताया है: सर्वर पर यह कुछ नहीं करता, हर खिलाड़ी इसे अपने गेम में इंस्टॉल करता है।',
  'core.vh.ts.badId': '{id} उस “लेखक-मॉड” रूप में नहीं है जो Thunderstore इस्तेमाल करता है।',
  'core.vh.ts.notPackage':
    '{mod} के लिए जो डाउनलोड हुआ वह Thunderstore पैकेज नहीं लगता: उसमें manifest.json नहीं है। सर्वर की किसी चीज़ को नहीं छुआ गया।',
  'core.vh.ts.pathTooLong':
    'इस सर्वर का फ़ोल्डर डिस्क में बहुत अंदर है, इसलिए इसमें मॉड नहीं चल सकते: पथ {length} अक्षरों तक जाता है और Windows सिर्फ़ {max} तक की अनुमति देता है। BepInEx लोड नहीं होगा और सर्वर बिना किसी मॉड के शुरू होगा। ऐप के डेटा फ़ोल्डर को किसी छोटे पथ वाली जगह पर ले जाएँ (ऐप सेटिंग्स → डेटा फ़ोल्डर) और फिर से कोशिश करें।',
  'core.vh.ts.preloaderFailed':
    'BepInEx शुरू नहीं हो पाया, इसलिए सर्वर बिना किसी मॉड के चला। लगभग हमेशा इसका कारण यह होता है कि सर्वर फ़ोल्डर डिस्क में बहुत अंदर है और पथ Windows की 260 अक्षरों की सीमा से आगे निकल जाते हैं।',
  'core.vh.onlyValheim': 'यह काम सिर्फ़ Valheim सर्वर के लिए है।',
  'core.vh.world.exists': '{name} नाम की दुनिया पहले से है।',
  'core.vh.world.missing': 'दुनिया {name} मौजूद नहीं है।',
  'core.vh.world.deleteActive':
    'जिस दुनिया में आप खेल रहे हैं, उसे हटाया नहीं जा सकता। पहले किसी दूसरी पर जाएँ।',
  'core.vh.mod.badId':
    'यह पहचानकर्ता नहीं लगता। Valheim, Steam ID (17 अंक) से चलता है, किरदार के नाम से नहीं: जब वह व्यक्ति आता है तो यह कंसोल में दिखती है।',
  'core.vh.mods.already': 'वह मॉड पहले से इस सर्वर पर है।',
  'core.vh.mods.installingLoader': 'मॉड लोडर BepInEx इंस्टॉल हो रहा है',
  'core.vh.mods.notHere': 'वह मॉड इस सर्वर पर नहीं है।',
  'core.vh.mods.removeModsFirst': 'पहले मॉड हटाएँ: BepInEx के बिना कोई भी लोड नहीं होगा।',
  'core.vh.mods.notOnDisk': 'यह सर्वर फ़ोल्डर में नहीं है।',
}
