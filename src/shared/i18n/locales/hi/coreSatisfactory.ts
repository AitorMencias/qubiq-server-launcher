import type { coreSatisfactory as source } from '../es/coreSatisfactory'
import type { Translation } from '../../types'

export const coreSatisfactory: Translation<typeof source> = {
  'core.sf.runFirst.listSessions': 'सेव देखने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.createGame': 'गेम बनाने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.loadSave': 'गेम लोड करने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.saveNow': 'गेम सेव करने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.deleteSave': 'सेव हटाने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.deleteSession': 'गेम हटाने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.getOptions': 'सेटिंग्स देखने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.setOptions': 'सेटिंग्स बदलने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.getGameRules': 'गेम के नियम देखने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.setGameRules': 'गेम के नियम बदलने के लिए सर्वर शुरू करना होगा।',
  'core.sf.runFirst.setClientPassword': 'खिलाड़ियों का पासवर्ड बदलने के लिए सर्वर शुरू करना होगा।',
  'core.sf.onlySatisfactory': 'यह काम सिर्फ़ Satisfactory सर्वर के लिए है।',
  'core.sf.session.needsName': 'गेम को एक नाम चाहिए।',
  'core.sf.session.deleteLoaded':
    'यही गेम अभी लोड है। इसे हटाने से पहले कोई दूसरा लोड करें, ताकि आपके पास एक भी न बचे ऐसा न हो।',
  'core.sf.mods.already': 'वह मॉड पहले से इस सर्वर पर है।',
  'core.sf.mods.installingLoader': 'मॉड लोडर SML इंस्टॉल हो रहा है',
  'core.sf.mods.notHere': 'वह मॉड इस सर्वर पर नहीं है।',
  'core.sf.mods.noLoaderVersion': 'SML का कोई ऐसा वर्शन नहीं है जिसे इंस्टॉल किया जा सके।',
  'core.sf.mods.noServerAnymore': '{mod} अब सर्वर के लिए वर्शन प्रकाशित नहीं करता।',
  'core.sf.mods.removeModsFirst': 'पहले मॉड हटाएँ: SML के बिना कोई भी लोड नहीं होगा।',
  'core.sf.mods.notOnDisk': 'यह सर्वर फ़ोल्डर में नहीं है।',
  'core.sf.portBusy':
    'पोर्ट {port} पहले से किसी दूसरे प्रोग्राम के पास है। इसे कॉन्फ़िगरेशन → कनेक्शन में बदलें, या उसे इस्तेमाल करने वाली चीज़ बंद करें।',
  'core.sf.reliablePortBusy':
    'पोर्ट {port}, जिसे Satisfactory हमेशा अपने संदेशों के लिए इस्तेमाल करता है, व्यस्त है। लगभग तय है कि आपका कोई दूसरा Satisfactory सर्वर चल रहा है: एक समय में एक ही चल सकता है, क्योंकि वह पोर्ट बदला नहीं जा सकता। दूसरा रोकें और फिर से कोशिश करें।',
  'core.sf.exitedOnStart': 'सर्वर शुरू होते समय बंद हो गया (कोड {code})।',
  'core.sf.noAnswer': 'सर्वर ने कभी जवाब नहीं दिया। कंसोल का लॉग देखें।',
  'core.sf.passwordShort': 'एडमिन पासवर्ड कम से कम 4 अक्षरों का होना चाहिए।',
  'core.sf.install.downloading': 'Steam से Satisfactory डाउनलोड हो रहा है (पहली बार लगभग 15 GB)',
  'core.sf.install.firstStart': 'सर्वर पहली बार शुरू हो रहा है',
  'core.sf.install.claiming': 'सर्वर को नाम और पासवर्ड दिया जा रहा है',
  'core.sf.install.creatingSession': 'गेम {session} बनाया जा रहा है',
  'core.sf.missingExe':
    'सर्वर की एग्ज़िक्यूटेबल फ़ाइल नहीं है। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें।',
  'core.sf.notResponding': 'सर्वर जवाब नहीं दे रहा।',
  'core.sf.noSession': 'सर्वर चल रहा है, पर कोई गेम लोड नहीं है।',
  'core.sf.sessionNotLoaded': 'गेम पूरी तरह लोड नहीं हुआ।',
  'core.sf.log.joined': '{player} गेम में आ गया',
  'core.sf.log.directIp':
    'किसी ने सीधे IP से जुड़ने की कोशिश की और गेम ने मना कर दिया। सर्वर को Satisfactory से जोड़ना होगा: Server Manager → Add Server, ऐप के दिए पते के साथ।',
  'core.sf.log.stopping': 'ऐप के कहने पर सर्वर बंद हो रहा है…',
  'core.sf.log.apiReady': 'सर्वर पैनल तैयार है। गेम लोड हो रहा है…',
  'core.sf.log.sml': 'मॉड लोडर SML {version} चल रहा है।',
  'core.sf.log.modLoaded': 'मॉड लोड हुआ: {mod} {version}',
  'core.sf.diag.portTitle': 'पोर्ट पहले से इस्तेमाल में है',
  'core.sf.diag.portDetail':
    'कोई दूसरा प्रोग्राम वह पोर्ट इस्तेमाल कर रहा है, या कोई दूसरा Satisfactory सर्वर चल रहा है (एक ही हो सकता है: गेम के संदेशों का पोर्ट 8888 हमेशा वही रहता है)। पोर्ट कॉन्फ़िगरेशन → कनेक्शन में बदलें या दूसरा सर्वर रोकें।',
  'core.sf.diag.crashedTitle': 'सर्वर विफल हो गया',
  'core.sf.diag.crashedDetail':
    'आंतरिक त्रुटि के कारण गेम बंद हो गया। अगर फिर से हो, तो इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें: यह सब कुछ दोबारा डाउनलोड किए बिना फ़ाइलें जाँचता है।',
  'core.sf.diag.memoryTitle': 'कंप्यूटर की मेमोरी ख़त्म हो गई',
  'core.sf.diag.memoryDetail':
    'Satisfactory को 8 GB खाली चाहिए, और बड़े गेम या चार से ज़्यादा खिलाड़ियों के साथ 16। दूसरे प्रोग्राम (या गेम, अगर इसी कंप्यूटर पर खुला है) बंद करें और इसे फिर से शुरू करें।',
  'core.sf.diag.unknownTitle': 'सर्वर अचानक बंद हो गया',
  'core.sf.diag.unknownDetail':
    'एग्ज़िट कोड {code}। क्या हुआ, यह देखने के लिए कंसोल की आख़िरी पंक्तियाँ देखें।',
  'core.sf.api.claimed': 'यह सर्वर पहले ही क्लेम हो चुका है: एडमिन पासवर्ड चाहिए।',
  'core.sf.api.wrongPassword': 'यह इस सर्वर का एडमिन पासवर्ड नहीं है।',
  'core.sf.api.noPermission': 'इस सर्वर पर ऐप के पास पर्याप्त अनुमतियाँ नहीं हैं।',
  'core.sf.api.expired': 'सर्वर के साथ सत्र ख़त्म हो गया है। यह अपने आप फिर से जुड़ जाएगा।',
  'core.sf.api.notClaimed': 'सर्वर अभी क्लेम नहीं हुआ है।',
  'core.sf.api.sessionRunning': 'सर्वर पर एक गेम चल रहा है।',
  'core.sf.api.timeout': 'सर्वर ने समय पर जवाब नहीं दिया।',
  'core.sf.api.unreadable': 'सर्वर ने कुछ ऐसा जवाब दिया जो समझ नहीं आता ({status})।',
  'core.sf.ficsit.error': 'ficsit.app ने एक त्रुटि के साथ जवाब दिया ({status})।',
  'core.sf.ficsit.empty': 'ficsit.app ने कुछ नहीं लौटाया।',
  'core.sf.ficsit.unreachable': 'ficsit.app से जानकारी नहीं मिल सकी: {message}',
  'core.sf.ficsit.anonymous': 'अनाम',
  'core.sf.ficsit.clientOnly':
    'यह सिर्फ़ गेम के लिए वर्शन प्रकाशित करता है, सर्वर के लिए नहीं: यह क्लाइंट मॉड है और हर खिलाड़ी इसे अपने गेम में इंस्टॉल करता है।',
  'core.sf.ficsit.noVersion': 'मॉड {mod} का कोई प्रकाशित वर्शन नहीं है जिसे इंस्टॉल किया जा सके।',
  'core.sf.ficsit.noServerVersion':
    '{mod} डेडिकेटेड सर्वर के लिए वर्शन प्रकाशित नहीं करता: यह क्लाइंट मॉड है और हर खिलाड़ी इसे अपने गेम में इंस्टॉल करता है।',
  'core.sf.ficsit.noDedicated': '{mod} का डेडिकेटेड सर्वर के लिए कोई वर्शन नहीं है।',
  'core.sf.log.sessionLoaded': 'गेम लोड हो गया।',
}
