/* English source strings remain the stable keys; transport records keep their canonical values. */
(() => {
    const messages = {
        'Your journey':['உங்கள் பயணம்','ඔබේ ගමන'],
        'Direct service':['நேரடிச் சேவை','සෘජු සේවාව'],
        'Stop timetable':['நிறுத்த நேர அட்டவணை','නැවතුම් කාලසටහන'],
        'Boarding stop':['ஏறும் நிறுத்தம்','බස් රථයට නගින නැවතුම'],
        'Final stop':['இறுதி நிறுத்தம்','අවසාන නැවතුම'],
        'Scheduled stop':['திட்டமிட்ட நிறுத்தம்','නියමිත නැවතුම'],
        'Scheduled time':['திட்டமிட்ட நேரம்','නියමිත වේලාව'],
        'Fare estimate':['உத்தேசக் கட்டணம்','ඇස්තමේන්තු ගාස්තුව'],
        'Per passenger':['ஒரு பயணிக்கு','එක් මගියෙකුට'],
        'Registration':['பதிவு எண்','ලියාපදිංචි අංකය'],
        'Travel time':['பயண நேரம்','ගමන් කාලය'],
        'Save journey':['பயணத்தைச் சேமியுங்கள்','ගමන සුරකින්න'],
        'Saved journey':['சேமித்த பயணம்','සුරැකි ගමන'],
        'Back to results':['முடிவுகளுக்குத் திரும்பவும்','ප්‍රතිඵල වෙත ආපසු'],
        'Journey map':['பயண வரைபடம்','ගමන් සිතියම'],
        'Start stop':['புறப்படும் நிறுத்தம்','ආරම්භක නැවතුම'],
        'Destination':['செல்லும் இடம்','ගමනාන්තය'],
        'Road route':['வீதி வழித்தடம்','මාර්ග දිශාව'],
        'Destination map':['செல்லும் இடத்தின் வரைபடம்','ගමනාන්ත සිතියම'],
        'Map view':['வரைபடக் காட்சி','සිතියම් දසුන'],
        'Open directions':['வழிகாட்டுதலைத் திறக்கவும்','දිශාවන් විවෘත කරන්න'],
        'Open in Google Maps':['Google Maps இல் திறக்கவும்','Google Maps හි විවෘත කරන්න'],
        'View stops':['நிறுத்தங்களைப் பாருங்கள்','නැවතුම් බලන්න'],
        'Map':['வரைபடம்','සිතියම'],
        'Loading map…':['வரைபடம் ஏற்றப்படுகிறது…','සිතියම පූරණය වෙමින්…'],
        'Previewing {operator}':['{operator} சேவையின் கண்ணோட்டம்','{operator} සේවාවේ පෙරදසුන'],
        '{count} stops':['{count} நிறுத்தங்கள்','නැවතුම් {count}'],
        'Map preview for {operator}':['{operator} சேவையின் வரைபடம்','{operator} සේවාවේ සිතියම'],
        'Google Maps: {place}':['Google Maps: {place}','Google Maps: {place}'],
        'Bus times are scheduled. Google directions may use a different road route.':['பஸ் நேரங்கள் திட்டமிட்டவை. Google வழிகாட்டுதல் வேறொரு வீதி வழியைக் காட்டலாம்.','බස් වේලාවන් නියමිත කාලසටහනට අනුවයි. Google දිශාවන් වෙනත් මාර්ගයක් පෙන්විය හැක.'],
        'Google Maps shows stop locations and optional road directions.':['Google Maps நிறுத்தங்களையும் வீதி வழிகாட்டுதலையும் காட்டுகிறது.','Google Maps නැවතුම් ස්ථාන සහ මාර්ග දිශාවන් පෙන්වයි.'],
        'Choose language':['மொழியைத் தேர்ந்தெடுங்கள்','භාෂාව තෝරන්න'],
        'Change language: {language}':['மொழியை மாற்றுங்கள்: {language}','භාෂාව වෙනස් කරන්න: {language}'],
        'A better way to get there.':['செல்லும் வழி இனிதாகட்டும்.','ඔබේ ගමනට වඩා හොඳ මඟක්.'],
        'YOUR WORKSPACE':['உங்கள் பணிப்பகுதி','ඔබේ වැඩ අවකාශය'],
        'Find a bus':['பஸ்ஸைத் தேடுங்கள்','බස් රථයක් සොයන්න'],
        'Explore routes':['வழித்தடங்களைப் பாருங்கள்','මාර්ග බලන්න'],
        'Saved journeys':['சேமித்த பயணங்கள்','සුරැකි ගමන්'],
        'Timetables':['நேர அட்டவணைகள்','කාලසටහන්'],
        'Behind the wheel?':['நீங்கள் ஓட்டுநரா?','ඔබ රියදුරෙක්ද?'],
        'Keep your passengers in the loop. Manage your trips with Vazhi.':['பயணிகளுக்குத் தகவல் தெரிவியுங்கள். Vazhi மூலம் உங்கள் பயணங்களை நிர்வகியுங்கள்.','මගීන් දැනුවත් කරන්න. Vazhi සමඟ ඔබේ ගමන් කළමනාකරණය කරන්න.'],
        'Driver workspace':['ஓட்டுநர் பணிப்பகுதி','රියදුරු වැඩ අවකාශය'],
        'Help & information':['உதவி மற்றும் தகவல்','උදව් සහ තොරතුරු'],
        'Made for the everyday journey':['அன்றாடப் பயணங்களுக்காக','එදිනෙදා ගමන වෙනුවෙන්'],
        'Passenger workspace':['பயணிகள் பகுதி','මගී වැඩ අවකාශය'],
        'Sri Lanka':['இலங்கை','ශ්‍රී ලංකාව'],
        'LESS WAITING. MORE LIVING.':['காத்திருப்பு குறையட்டும். பயணம் இனிக்கட்டும்.','අඩු බලා සිටීමක්. වැඩි නිදහසක්.'],
        'Your next journey starts here.':['உங்கள் அடுத்த பயணம் இங்கே தொடங்குகிறது.','ඔබේ මීළඟ ගමන මෙතැනින් ඇරඹේ.'],
        'Your next journey starts here':['உங்கள் அடுத்த பயணம் இங்கே தொடங்குகிறது','ඔබේ මීළඟ ගමන මෙතැනින් ඇරඹේ'],
        'The right bus. The right time. A little more peace of mind.':['சரியான பஸ். சரியான நேரம். நிம்மதியான பயணம்.','නිවැරදි බසය. නිවැරදි වේලාව. සැනසිලිදායක ගමනක්.'],
        'Where are you headed?':['எங்கு செல்ல விரும்புகிறீர்கள்?','ඔබ යන්නේ කොහේද?'],
        'Every stop, a new possibility.':['ஒவ்வொரு நிறுத்தமும் ஒரு புதிய வாய்ப்பு.','සෑම නැවතුමකම නව අවස්ථාවක්.'],
        'FROM':['புறப்படும் இடம்','පිටත්වන ස්ථානය'],
        'TO':['செல்லும் இடம்','ගමනාන්තය'],
        'TRAVEL DATE':['பயணத் தேதி','ගමන් දිනය'],
        'Find buses':['பஸ்ஸுகளைத் தேடுங்கள்','බස් රථ සොයන්න'],
        'Popular journeys':['பிரபலமான பயணங்கள்','ජනප්‍රිය ගමන්'],
        'Sort by':['வரிசைப்படுத்தல்','අනුපිළිවෙළ'],
        'Departure time':['புறப்படும் நேரம்','පිටත්වන වේලාව'],
        'Lowest fare':['குறைந்த கட்டணம்','අඩුම ගාස්තුව'],
        'Fastest journey':['விரைவான பயணம்','වේගවත්ම ගමන'],
        'All buses':['அனைத்துப் பஸ்ஸுகளும்','සියලු බස් රථ'],
        'Government':['அரசு','රජයේ'],
        'Private':['தனியார்','පෞද්ගලික'],
        'AC only':['குளிரூட்டியவை மட்டும்','වායුසමීකරණය පමණි'],
        'Demo timetable • Sample fares and driver-reported updates. Times may vary with traffic.':['மாதிரி நேர அட்டவணை • மாதிரிக் கட்டணங்களும் ஓட்டுநர் தகவல்களும். போக்குவரத்தால் நேரம் மாறலாம்.','ආදර්ශ කාලසටහන • ආදර්ශ ගාස්තු සහ රියදුරු යාවත්කාලීන. වාහන තදබදය අනුව වේලාවන් වෙනස් විය හැක.'],
        'Your journey, at a glance':['உங்கள் பயணம் ஒரே பார்வையில்','ඔබේ ගමන කෙටියෙන්'],
        'ROUTE PREVIEW':['வழித்தடக் கண்ணோட்டம்','මාර්ග පෙරදසුන'],
        'Illustrative route':['விளக்க வழித்தடம்','ආදර්ශ මාර්ගය'],
        'START YOUR JOURNEY':['புறப்படும் இடம்','ගමන ආරම්භය'],
        'YOUR DESTINATION':['உங்கள் இலக்கு','ඔබේ ගමනාන්තය'],
        'A LITTLE TRAVEL WISDOM':['ஒரு சிறிய பயணக் குறிப்பு','ගමනට පුංචි උපදෙසක්'],
        'A good journey starts early.':['இனிய பயணம் நேரத்தோடு தொடங்கும்.','හොඳ ගමනක් කලින් ඇරඹේ.'],
        'Be at your stop 10 minutes before departure. Your next adventure can wait. Your bus might not.':['புறப்படும் நேரத்திற்கு 10 நிமிடங்கள் முன்பே நிறுத்தத்திற்கு வாருங்கள். பஸ்ஸைத் தவறவிடாமல் பயணத்தைத் தொடங்குங்கள்.','පිටත්වීමට මිනිත්තු 10කට පෙර නැවතුමට පැමිණෙන්න. ඔබේ ගමන නියමිත වේලාවට අරඹන්න.'],
        'Government & private buses.':['அரசு மற்றும் தனியார் பஸ்ஸுகள்.','රජයේ සහ පෞද්ගලික බස් රථ.'],
        'One simpler journey.':['எளிதான ஒரு பயணம்.','වඩා පහසු ගමනක්.'],
        'Everyday journeys, thoughtfully connected.':['அன்றாடப் பயணங்களை எளிதாக இணைக்கிறோம்.','එදිනෙදා ගමන් පහසුවෙන් සම්බන්ධ කරමින්.'],
        'Built for the road ahead':['உங்கள் அடுத்த பயணத்திற்காக','ඉදිරි ගමන වෙනුවෙන්'],
        'VAZHI FOR DRIVERS':['ஓட்டுநர்களுக்கான VAZHI','රියදුරන් සඳහා VAZHI'],
        'Your route. Your workspace.':['உங்கள் வழித்தடம். உங்கள் பணிப்பகுதி.','ඔබේ මාර්ගය. ඔබේ වැඩ අවකාශය.'],
        'Sign in to share trip and stop updates with your passengers.':['பயண மற்றும் நிறுத்தத் தகவல்களைப் பயணிகளுடன் பகிர உள்நுழையுங்கள்.','ගමන් සහ නැවතුම් තොරතුරු මගීන් සමඟ බෙදා ගැනීමට පිවිසෙන්න.'],
        'Email address':['மின்னஞ்சல் முகவரி','විද්‍යුත් තැපැල් ලිපිනය'],
        'Password':['கடவுச்சொல்','මුරපදය'],
        'Enter your password':['உங்கள் கடவுச்சொல்லை உள்ளிடுங்கள்','ඔබේ මුරපදය ඇතුළත් කරන්න'],
        'Sign in to workspace':['பணிப்பகுதியில் உள்நுழையுங்கள்','වැඩ අවකාශයට පිවිසෙන්න'],
        'Try the demo workspace':['மாதிரிப் பணிப்பகுதியைப் பாருங்கள்','ආදර්ශ වැඩ අවකාශය අත්හදා බලන්න'],
        'Use demo account →':['மாதிரிக் கணக்கைப் பயன்படுத்துங்கள் →','ආදර්ශ ගිණුම භාවිත කරන්න →'],
        'HERE TO HELP':['உதவிக்காக இங்கே','ඔබට උදව් කිරීමට'],
        'Make yourself at home.':['எளிதாகப் பயன்படுத்துங்கள்.','පහසුවෙන් භාවිත කරන්න.'],
        'Find a bus by choosing your departure city, destination and travel date. Compare operators and open a service to see its full stop timetable.':['புறப்படும் நகரம், செல்லும் இடம், பயணத் தேதி ஆகியவற்றைத் தேர்ந்தெடுத்து பஸ்ஸைத் தேடுங்கள். பஸ் சேவைகளை ஒப்பிட்டு முழு நிறுத்த நேர அட்டவணையைப் பாருங்கள்.','පිටත්වන නගරය, ගමනාන්තය සහ දිනය තෝරා බසයක් සොයන්න. සේවා සසඳා සම්පූර්ණ නැවතුම් කාලසටහන බලන්න.'],
        'Save the routes you love':['விருப்பமான வழித்தடங்களைச் சேமியுங்கள்','ඔබ කැමති මාර්ග සුරකින්න'],
        'Tap the heart on a bus to save it on this device. No passenger account is needed.':['இந்தச் சாதனத்தில் பஸ் சேவையைச் சேமிக்க இதயக் குறியீட்டைத் தொடுங்கள். பயணிகள் கணக்கு தேவையில்லை.','මෙම උපාංගයේ සේවාව සුරැකීමට හදවත් ලකුණ තට්ටු කරන්න. මගී ගිණුමක් අවශ්‍ය නැත.'],
        'For drivers':['ஓட்டுநர்களுக்காக','රියදුරන් සඳහා'],
        'Use the driver workspace to update your assigned services, current stop and delays. Updates are saved to the server.':['ஒதுக்கப்பட்ட சேவைகள், தற்போதைய நிறுத்தம் மற்றும் தாமதங்களை ஓட்டுநர் பணிப்பகுதியில் புதுப்பிக்கலாம். தகவல்கள் சேவையகத்தில் சேமிக்கப்படும்.','ඔබට පැවරූ සේවා, වත්මන් නැවතුම සහ ප්‍රමාද රියදුරු වැඩ අවකාශයෙන් යාවත්කාලීන කරන්න. තොරතුරු සේවාදායකයේ සුරැකේ.'],
        'About this demo':['இந்த மாதிரியைப் பற்றி','මෙම ආදර්ශය ගැන'],
        'These are sample daily services and fares, not verified transport information. Google Maps shows stop locations and optional road directions. GPS tracking, booking, payments and push notifications are not connected.':['இவை மாதிரி தினசரி சேவைகளும் கட்டணங்களும் மட்டுமே; உறுதிப்படுத்தப்பட்ட போக்குவரத்துத் தகவல்கள் அல்ல. Google Maps நிறுத்தங்களையும் வீதி வழிகாட்டுதலையும் காட்டுகிறது. GPS, முன்பதிவு, கட்டணம் செலுத்துதல் மற்றும் அறிவிப்புகள் இணைக்கப்படவில்லை.','මේවා ආදර්ශ දෛනික සේවා සහ ගාස්තු පමණි. සත්‍යාපිත ප්‍රවාහන තොරතුරු නොවේ. Google Maps නැවතුම් ස්ථාන සහ මාර්ග දිශාවන් පෙන්වයි. GPS, වෙන්කිරීම්, ගෙවීම් සහ දැනුම්දීම් සම්බන්ධ කර නැත.'],
        'Dark mode':['இருண்ட தோற்றம்','අඳුරු තේමාව'],
        'Light mode':['ஒளிர் தோற்றம்','ආලෝක තේමාව'],
        'Switch to dark mode':['இருண்ட தோற்றத்திற்கு மாற்றுங்கள்','අඳුරු තේමාවට මාරු වන්න'],
        'Switch to light mode':['ஒளிர் தோற்றத்திற்கு மாற்றுங்கள்','ආලෝක තේමාවට මාරු වන්න'],
        'Close dialog':['சாளரத்தை மூடுங்கள்','කවුළුව වසන්න'],
        'Open driver workspace':['ஓட்டுநர் பணிப்பகுதியைத் திறக்கவும்','රියදුරු වැඩ අවකාශය විවෘත කරන්න'],
        'Swap origin and destination':['புறப்படும் இடத்தையும் செல்லும் இடத்தையும் மாற்றுங்கள்','පිටත්වන ස්ථානය සහ ගමනාන්තය මාරු කරන්න'],
        'Main navigation':['முதன்மை வழிசெலுத்தல்','ප්‍රධාන සංචාලනය'],
        'Bus operator type':['பஸ் சேவை வகை','බස් සේවා වර්ගය'],
        'Vazhi home':['Vazhi முகப்பு','Vazhi මුල් පිටුව'],
        'Vazhi — bus and road logo':['Vazhi — பஸ் மற்றும் வீதி சின்னம்','Vazhi — බස් සහ මාර්ග ලාංඡනය'],
        'Illustrative route schematic, not a geographic map':['விளக்க வழித்தட வரைவு; புவியியல் வரைபடம் அல்ல','භූගෝලීය සිතියමක් නොවන ආදර්ශ මාර්ග සටහන'],
        'Vazhi — Your everyday journey, made simple':['Vazhi — உங்கள் அன்றாடப் பயணம் எளிதாக','Vazhi — ඔබේ එදිනෙදා ගමන පහසුවෙන්'],
        'A new route. A new possibility.':['புதிய வழித்தடம். புதிய வாய்ப்பு.','නව මාර්ගයක්. නව අවස්ථාවක්.'],
        'Discover the daily services connecting your favourite places.':['உங்கள் விருப்பமான இடங்களை இணைக்கும் தினசரி சேவைகளைப் பாருங்கள்.','ඔබ කැමති ස්ථාන සම්බන්ධ කරන දෛනික සේවා බලන්න.'],
        'Keep your favourite journeys close.':['விருப்பமான பயணங்களைச் சேமித்து வையுங்கள்.','ඔබ කැමති ගමන් ළඟින් තබාගන්න.'],
        'Your saved services, ready whenever you need them.':['உங்களுக்குத் தேவைப்படும் நேரத்தில் சேமித்த சேவைகளைப் பாருங்கள்.','ඔබට අවශ්‍ය විට සුරැකි සේවා සූදානම්.'],
        'A little planning goes a long way.':['சிறிய திட்டமிடல் பயணத்தை எளிதாக்கும்.','පුංචි සැලසුමක් ගමන පහසු කරයි.'],
        'Compare scheduled departures across all sample routes.':['அனைத்து மாதிரி வழித்தடங்களின் புறப்படும் நேரங்களை ஒப்பிடுங்கள்.','සියලු ආදර්ශ මාර්ගවල පිටත්වීම් සසඳන්න.'],
        'Good journeys start with you.':['இனிய பயணங்கள் உங்களிடம் தொடங்குகின்றன.','හොඳ ගමන් ඔබෙන් ඇරඹේ.'],
        'Keep passengers informed, one stop at a time.':['ஒவ்வொரு நிறுத்தத்திலும் பயணிகளுக்குத் தகவல் தெரிவியுங்கள்.','සෑම නැවතුමකදීම මගීන් දැනුවත් කරන්න.'],
        'Your saved journeys':['நீங்கள் சேமித்த பயணங்கள்','ඔබේ සුරැකි ගමන්'],
        '{count} bus available':['{count} பஸ் உள்ளது','බස් රථ {count}ක් ඇත'],
        '{count} buses available':['{count} பஸ்ஸுகள் உள்ளன','බස් රථ {count}ක් ඇත'],
        'Daily sample services':['மாதிரி தினசரி சேவைகள்','ආදර්ශ දෛනික සේවා'],
        'Your favourite journeys belong here.':['உங்கள் விருப்பமான பயணங்களை இங்கே சேமியுங்கள்.','ඔබ කැමති ගමන් මෙහි සුරකින්න.'],
        'No buses found for this journey.':['இந்தப் பயணத்திற்குப் பஸ்ஸுகள் இல்லை.','මෙම ගමන සඳහා බස් රථ හමු නොවීය.'],
        'Tap the heart on a service to keep it close.':['சேவையைச் சேமிக்க இதயக் குறியீட்டைத் தொடுங்கள்.','සේවාව සුරැකීමට හදවත් ලකුණ තට්ටු කරන්න.'],
        'Try another destination or change your filters.':['வேறொரு இடத்தைத் தேர்ந்தெடுக்கவும் அல்லது வடிகட்டிகளை மாற்றவும்.','වෙනත් ගමනාන්තයක් හෝ පෙරහන් තෝරන්න.'],
        'Explore all buses':['அனைத்துப் பஸ்ஸுகளையும் பாருங்கள்','සියලු බස් රථ බලන්න'],
        'Route {number}':['வழித்தடம் {number}','මාර්ගය {number}'],
        'ROUTE {number}':['வழித்தடம் {number}','මාර්ගය {number}'],
        '{count} daily services':['{count} தினசரி சேவைகள்','දෛනික සේවා {count}ක්'],
        'From Rs. {fare}':['ரூ. {fare} முதல்','රු. {fare} සිට'],
        'Journey':['பயணம்','ගමන'],
        'Operator':['சேவை நிறுவனம்','සේවා සපයන්නා'],
        'Departure':['புறப்பாடு','පිටත්වීම'],
        'Arrival':['வருகை','පැමිණීම'],
        'Fare':['கட்டணம்','ගාස්තුව'],
        'Scheduled':['திட்டமிட்டபடி','නියමිතයි'],
        'On route':['பயணத்தில்','ගමන් කරමින්'],
        'At stop':['நிறுத்தத்தில்','නැවතුමේ'],
        'Completed':['முடிந்தது','අවසන්'],
        'Cancelled':['ரத்து செய்யப்பட்டது','අවලංගුයි'],
        '{count} min delay':['{count} நிமிடத் தாமதம்','මිනිත්තු {count}ක ප්‍රමාදයක්'],
        'Save {operator} {time} service':['{operator} {time} சேவையைச் சேமிக்கவும்','{operator} {time} සේවාව සුරකින්න'],
        'Unsave {operator} {time} service':['{operator} {time} சேவையின் சேமிப்பை நீக்கவும்','{operator} {time} සේවාව සුරැකුම්වලින් ඉවත් කරන්න'],
        'Bus Stand':['பஸ் நிலையம்','බස් නැවතුම්පොළ'],
        '{city} Bus Stand':['{city} பஸ் நிலையம்','{city} බස් නැවතුම්පොළ'],
        '{count} stops · Direct':['{count} நிறுத்தங்கள் · நேரடிப் பயணம்','නැවතුම් {count} · සෘජු ගමන'],
        'Rs.':['ரூ.','රු.'],
        'Semi luxury':['அரை சொகுசு','අර්ධ සුඛෝපභෝගී'],
        'Air conditioned':['குளிரூட்டப்பட்டது','වායුසමීකරණය කළ'],
        'Normal service':['சாதாரண சேவை','සාමාන්‍ය සේවාව'],
        'Driver update':['ஓட்டுநர் தகவல்','රියදුරු යාවත්කාලීනය'],
        'Daily service':['தினசரி சேவை','දෛනික සේවාව'],
        'View journey':['பயணத்தைப் பாருங்கள்','ගමන බලන්න'],
        'Choose different departure and destination cities.':['புறப்படும் நகரமும் செல்லும் நகரமும் வெவ்வேறாக இருக்க வேண்டும்.','පිටත්වන සහ ගමනාන්ත නගර වෙනස් විය යුතුය.'],
        'Device storage is unavailable. Saved for this session.':['சாதனச் சேமிப்பு கிடைக்கவில்லை. இந்த அமர்வில் மட்டும் சேமிக்கப்பட்டது.','උපාංග ආචයනය නොමැත. මෙම සැසිය සඳහා පමණක් සුරැකිණි.'],
        'Journey removed from saved.':['சேமித்த பயணங்களிலிருந்து நீக்கப்பட்டது.','ගමන සුරැකුම්වලින් ඉවත් කෙරිණි.'],
        'Journey saved. Find it in Saved journeys.':['பயணம் சேமிக்கப்பட்டது. சேமித்த பயணங்களில் பாருங்கள்.','ගමන සුරැකිණි. සුරැකි ගමන් තුළ බලන්න.'],
        'YOUR JOURNEY, STOP BY STOP':['ஒவ்வொரு நிறுத்தத்திலும் உங்கள் பயணம்','නැවතුමෙන් නැවතුමට ඔබේ ගමන'],
        'Last reported stop':['கடைசியாகத் தெரிவித்த நிறுத்தம்','අවසන් වරට වාර්තා කළ නැවතුම'],
        '{fare} per passenger · {duration} scheduled travel.':['ஒரு பயணிக்கு {fare} · திட்டமிட்ட பயண நேரம் {duration}.','මගියෙකුට {fare} · නියමිත ගමන් කාලය {duration}.'],
        'Scheduled times shown.':['திட்டமிட்ட நேரங்கள் காட்டப்பட்டுள்ளன.','නියමිත වේලාවන් පෙන්වා ඇත.'],
        'Driver reports a {count}-minute delay.':['ஓட்டுநர் {count} நிமிடத் தாமதத்தைத் தெரிவித்துள்ளார்.','රියදුරු මිනිත්තු {count}ක ප්‍රමාදයක් වාර්තා කරයි.'],
        'Sample service; confirm with the operator before travel.':['இது மாதிரிச் சேவை; பயணத்திற்கு முன் சேவை நிறுவனத்திடம் உறுதிப்படுத்துங்கள்.','ආදර්ශ සේවාවකි; ගමනට පෙර සේවා සපයන්නාගෙන් තහවුරු කරගන්න.'],
        'Last updated {time}.':['கடைசிப் புதுப்பிப்பு: {time}.','අවසන් යාවත්කාලීනය: {time}.'],
        'Your session may have expired. Refresh and try again.':['உங்கள் அமர்வு காலாவதியாகியிருக்கலாம். பக்கத்தைப் புதுப்பித்து மீண்டும் முயலுங்கள்.','ඔබේ සැසිය කල් ඉකුත් වී තිබිය හැක. පිටුව නැවුම් කර නැවත උත්සාහ කරන්න.'],
        'Something went wrong. Please try again.':['பிழை ஏற்பட்டது. மீண்டும் முயலுங்கள்.','දෝෂයක් සිදුවිය. නැවත උත්සාහ කරන්න.'],
        'The email or password is incorrect.':['மின்னஞ்சல் அல்லது கடவுச்சொல் தவறானது.','විද්‍යුත් තැපැල් ලිපිනය හෝ මුරපදය වැරදියි.'],
        'Trip updated. Passengers can now see your latest status.':['பயணம் புதுப்பிக்கப்பட்டது. பயணிகள் உங்கள் புதிய நிலையைப் பார்க்கலாம்.','ගමන යාවත්කාලීන කෙරිණි. මගීන්ට ඔබේ නවතම තත්ත්වය දැන් දැකිය හැක.'],
        'Demo workspace • Update only while safely parked. All listed services and fares are sample data.':['மாதிரிப் பணிப்பகுதி • பாதுகாப்பாக நிறுத்திய பிறகே புதுப்பிக்கவும். சேவைகளும் கட்டணங்களும் மாதிரித் தகவல்கள்.','ආදර්ශ වැඩ අවකාශය • ආරක්ෂිතව නවතා සිටින විට පමණක් යාවත්කාලීන කරන්න. සේවා සහ ගාස්තු ආදර්ශ දත්ත වේ.'],
        'Welcome back, {name}.':['மீண்டும் வருக, {name}.','නැවතත් සාදරයෙන් පිළිගනිමු, {name}.'],
        '{count} assigned services · Your updates help passengers plan ahead.':['ஒதுக்கப்பட்ட சேவைகள் {count} · உங்கள் தகவல்கள் பயணிகளின் திட்டமிடலுக்கு உதவும்.','ඔබට පැවරූ සේවා {count}ක් · ඔබේ යාවත්කාලීන මගීන්ට සැලසුම් කිරීමට උපකාරී වේ.'],
        'Sign out':['வெளியேறுங்கள்','වරනය වන්න'],
        'Trip status':['பயண நிலை','ගමන් තත්ත්වය'],
        'Current stop':['தற்போதைய நிறுத்தம்','වත්මන් නැවතුම'],
        'Delay in minutes':['தாமதம் (நிமிடங்களில்)','ප්‍රමාදය මිනිත්තුවලින්'],
        'Publish trip update':['பயணத் தகவலைப் புதுப்பியுங்கள்','ගමන් යාවත්කාලීනය පළ කරන්න'],
        '{hours}h':['{hours} மணி','පැය {hours}'],
        '{hours}h {minutes}m':['{hours} மணி {minutes} நிமிடம்','පැය {hours} මිනිත්තු {minutes}'],
        'AM':['மு.ப.','පෙ.ව.'], 'PM':['பி.ப.','ප.ව.'],
        'Colombo':['கொழும்பு','කොළඹ'], 'Kandy':['கண்டி','මහනුවර'], 'Galle':['காலி','ගාල්ල'], 'Jaffna':['யாழ்ப்பாணம்','යාපනය'],
        'Colombo Fort':['கொழும்பு கோட்டை','කොළඹ කොටුව'], 'Kadawatha':['கடவத்தை','කඩවත'], 'Nittambuwa':['நிட்டம்புவ','නිට්ටඹුව'],
        'Kegalle':['கேகாலை','කෑගල්ල'], 'Peradeniya':['பேராதனை','පේරාදෙණිය'], 'Panadura':['பாணந்துறை','පානදුර'],
        'Kurunegala':['குருநாகல்','කුරුණෑගල'], 'Ambepussa':['அம்பேபுஸ்ஸ','අඹේපුස්ස']
    };
    Object.assign(messages, window.VazhiAccountMessages || {});
    let language = 'en';
    try { const saved = localStorage.getItem('vazhi-language'); if (['en','ta','si'].includes(saved)) language = saved; } catch {}
    const sourceText = new WeakMap();
    const sourceAttributes = new WeakMap();
    function t(key, values = {}) {
        const template = language === 'en' ? key : (messages[key]?.[language === 'ta' ? 0 : 1] ?? key);
        return template.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(values, name) ? String(values[name]) : match);
    }
    function place(name) {
        if (name.endsWith(' Bus Stand')) return t('{city} Bus Stand', {city:t(name.slice(0,-10))});
        return t(name);
    }
    function text(value) {
        const trimmed=value.trim();
        let translated;
        if (trimmed.includes(' → ')) translated=trimmed.split(' → ').map(place).join(' → ');
        else translated=place(trimmed);
        return value.replace(trimmed,translated);
    }
    function applyStatic() {
        document.documentElement.lang = language;
        document.title=t(document.documentElement.dataset.pageTitle||'Vazhi — Your everyday journey, made simple');
        // Explicit option values keep filters and driver requests in the database language.
        document.querySelectorAll('option:not([value])').forEach(option=>option.setAttribute('value',option.textContent));
        const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement?.closest('script,style,.theme-label,.language-picker,[data-no-translate],option[data-language-name]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
        let node;
        while((node=walker.nextNode())) {
            if(!sourceText.has(node))sourceText.set(node,node.nodeValue);
            const translated=text(sourceText.get(node));
            if(node.nodeValue!==translated)node.nodeValue=translated;
        }
        document.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(element=>{
            if(element.id==='theme-toggle'||element.closest('.language-picker'))return;
            if(!sourceAttributes.has(element))sourceAttributes.set(element,{});
            const original=sourceAttributes.get(element);
            for(const attr of ['aria-label','title','placeholder','alt'])if(element.hasAttribute(attr)){
                if(!(attr in original))original[attr]=element.getAttribute(attr);
                element.setAttribute(attr,text(original[attr]));
            }
        });
        syncLanguagePicker();
    }

    function syncLanguagePicker() {
        const picker=document.getElementById('language-picker');
        if(!picker)return;
        const names={en:'English',ta:'தமிழ்',si:'සිංහල'};
        picker.querySelector('.language-current').textContent=names[language];
        picker.querySelector('.language-code').textContent=language.toUpperCase();
        picker.querySelector('.language-menu-heading').textContent=t('Choose language');
        picker.querySelector('.language-trigger').setAttribute('aria-label',t('Change language: {language}',{language:names[language]}));
        picker.querySelectorAll('[data-language]').forEach(choice=>{
            choice.classList.toggle('is-selected',choice.dataset.language===language);
            choice.setAttribute('aria-checked',String(choice.dataset.language===language));
        });
    }
    function setupLanguagePicker() {
        const picker=document.getElementById('language-picker');
        if(!picker)return;
        const trigger=document.getElementById('language-trigger');
        const menu=document.getElementById('language-menu');
        const choices=[...menu.querySelectorAll('[data-language]')];
        function close(restoreFocus=false){
            menu.hidden=true;
            trigger.setAttribute('aria-expanded','false');
            if(restoreFocus)trigger.focus();
        }
        function open(position='selected'){
            menu.hidden=false;
            trigger.setAttribute('aria-expanded','true');
            const target=position==='first'?choices[0]:position==='last'?choices.at(-1):choices.find(choice=>choice.dataset.language===language);
            target?.focus();
        }
        trigger.addEventListener('click',()=>menu.hidden?open():close());
        trigger.addEventListener('keydown',event=>{
            if(event.key==='ArrowDown'||event.key==='ArrowUp'){
                event.preventDefault();open(event.key==='ArrowDown'?'first':'last');
            }
        });
        choices.forEach(choice=>choice.addEventListener('click',()=>{
            setLanguage(choice.dataset.language);close(true);
        }));
        menu.addEventListener('keydown',event=>{
            const index=choices.indexOf(document.activeElement);
            let next;
            if(event.key==='ArrowDown')next=(index+1)%choices.length;
            if(event.key==='ArrowUp')next=(index-1+choices.length)%choices.length;
            if(event.key==='Home')next=0;
            if(event.key==='End')next=choices.length-1;
            if(next!==undefined){event.preventDefault();choices[next].focus();}
        });
        document.addEventListener('keydown',event=>{
            if(event.key==='Escape'&&!menu.hidden){event.preventDefault();close(true);}
        });
        document.addEventListener('click',event=>{if(!picker.contains(event.target))close();});
        picker.addEventListener('focusout',event=>{if(!picker.contains(event.relatedTarget))close();});
    }

    function setLanguage(next) {
        language=['en','ta','si'].includes(next)?next:'en';
        try { localStorage.setItem('vazhi-language',language); } catch {}
        applyStatic();
        window.dispatchEvent(new Event('vazhi:languagechange'));
    }
    window.VazhiI18n={t,place,applyStatic,setLanguage,get language(){return language;},get locale(){return {en:'en-GB',ta:'ta-LK',si:'si-LK'}[language];},messages};
    if(typeof document==='undefined')return;
    applyStatic();
    setupLanguagePicker();
})();
