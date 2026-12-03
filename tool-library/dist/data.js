window.TOOL_GROUPS = [
  {id:'visual',name:'視覺設計',icon:'✎',color:'#975577',categories:[
    ['visual-inspiration','設計靈感','作品集 視覺參考 平面設計'],
    ['visual-assets','圖庫與設計素材','素材庫 stock 插畫 照片 圖示 音效'],
    ['visual-colors','配色與漸層','調色盤 色票 色碼 palette gradient'],
    ['visual-fonts','字型資源','字體 字型下載 font typography'],
    ['visual-editor','設計編輯與背景','排版 拼圖 背景圖樣 SVG'],
    ['visual-3d','3D 設計與模型','立體設計 3D 建模 模型素材']
  ]},
  {id:'web',name:'網站開發',icon:'▦',color:'#426d9d',categories:[
    ['web-inspiration','網站案例與範本','網頁設計 UI/UX 網站靈感 landing page template'],
    ['web-ui','介面元件與圖示','UI 元件 網頁元件 component icon'],
    ['web-gallery','輪播與燈箱','幻燈片 相簿 圖片預覽 slider carousel lightbox'],
    ['web-motion','動畫與互動圖形','網頁動畫 畫布 捲動 animation'],
    ['web-features','操作互動與資料元件','拖曳 彈窗 圖表 表格 日曆'],
    ['web-resources','開發資源與教學','前端開發 程式範例 CDN 多語系']
  ]},
  {id:'utility',name:'實用工具',icon:'⌘',color:'#467966',categories:[
    ['utility-image','圖片壓縮與轉檔','圖檔轉換 圖片最佳化 image compression'],
    ['utility-video','影音編輯與壓縮','影片處理 影片剪輯 video MP4'],
    ['utility-code','程式碼處理','程式碼壓縮 minifier'],
    ['utility-links','短網址與連結管理','縮網址 縮短連結 QRCode QR Code']
  ]},
  {id:'ai',name:'AI 應用',icon:'✦',color:'#6d56a5',categories:[
    ['ai-assistants','AI 助理與協作','聊天機器人 生成式 AI chatbot'],
    ['ai-design','AI 設計與圖解','介面設計 原型 流程圖 簡報'],
    ['ai-architecture','AI 建築與空間渲染','室內設計 建築視覺化 rendering'],
    ['ai-image','AI 圖像處理','去背 背景移除 照片修復'],
    ['ai-video','AI 影片生成','文字轉影片 圖片轉影片 text to video image to video']
  ]}
];

(() => {
const legacyCategories = {
  ui:'web-ui',carousel:'web-gallery',lightbox:'web-gallery',scroll:'web-motion',
  graphics:'web-motion',interaction:'web-features',data:'web-features',audio:'web-resources',
  resources:'web-resources',assets:'visual-assets',stock:'visual-assets',design:'visual-editor',
  inspiration:'visual-inspiration',colors:'visual-colors',fonts:'visual-fonts',models:'visual-3d',
  'image-tools':'utility-image','video-tools':'utility-video','ai-render':'ai-architecture',
  '3d-design':'visual-3d','ai-work':'ai-assistants','link-tools':'utility-links'
};
const tagNames = new Map(Object.entries({
  'UI':'UI 元件','燈箱':'圖片燈箱','進場動畫':'捲動動畫','向量':'向量圖形',
  '2D':'2D 圖形','線上編輯':'線上編輯器','背景移除':'去背','AI 去背':'去背',
  'AI 修復':'AI 照片修復','AI 影片':'AI 影片生成','音訊':'音訊開發','i18n':'多語系',
  '圖表':'資料視覺化','旋轉縮放':'變形動畫','網站嵌入':'網頁嵌入'
}));

// The optional sixth field reclassifies a seed whose old category was too broad.
const entries = [
['Ionicons','https://ionic.io/ionicons','ui','開源 SVG 圖示庫，適合網站、App 與介面按鈕使用。',['SVG','圖示']],
['Flowbite','https://flowbite.com/','ui','基於 Tailwind CSS 的 UI 元件庫，提供導覽列、按鈕、彈窗與圖示資源。',['Tailwind CSS','UI']],
['Swiper','https://swiperjs.com/','carousel','支援觸控滑動的輪播套件，適合圖片、卡片與橫幅展示。',['JavaScript','觸控']],
['Splide','https://splidejs.com/','carousel','輕量、無外部依賴的輪播套件，重視無障礙操作。',['JavaScript','無障礙']],
['Glider.js','https://nickpiscitelli.github.io/Glider.js/','carousel','利用原生捲動建立橫向滑動清單，適合商品卡片；不提供無限循環。',['JavaScript','原生捲動']],
['slick','https://kenwheeler.github.io/slick/','carousel','jQuery 輪播套件，支援自動播放、斷點設定與多張圖片展示。',['jQuery','輪播']],
['Owl Carousel 2','https://owlcarousel2.github.io/OwlCarousel2/','carousel','支援觸控與拖曳的 jQuery 輪播套件，可設定響應式版面。',['jQuery','響應式']],
['Fancybox','https://fancyapps.com/','lightbox','以燈箱呈現圖片、影片等內容；同站另提供輪播與縮放工具。',['JavaScript','燈箱']],
['Lightbox2','https://lokeshdhakar.com/projects/lightbox2/','lightbox','點擊圖片後浮層放大，支援相簿群組與前後切換。',['JavaScript','相簿']],
['baguetteBox.js','https://feimosi.github.io/baguetteBox.js/','lightbox','純 JavaScript 的輕量圖片燈箱，適合簡單相簿。',['JavaScript','輕量']],
['AOS','https://michalsnik.github.io/aos/','scroll','元素捲入畫面時，觸發淡入、滑入、翻轉等動畫。',['JavaScript','進場動畫']],
['ScrollReveal','https://scrollrevealjs.org/','scroll','為捲入畫面的元素加入進場動畫，可設定延遲與排列節奏。',['JavaScript','進場動畫']],
['Smooth Scrollbar','https://idiotwu.github.io/smooth-scrollbar/','scroll','提供平滑、帶慣性的捲動效果與自訂捲軸。',['JavaScript','平滑捲動']],
['fullPage.js','https://alvarotrigo.com/fullPage/','scroll','製作全螢幕分段捲動頁面，適合品牌介紹與作品展示。',['JavaScript','全頁捲動']],
['Rellax','https://dixonandmoe.com/rellax/','scroll','讓元素以不同速度隨頁面移動，製作視差捲動效果。',['JavaScript','視差']],
['Paper.js','https://paperjs.org/','graphics','基於 Canvas 的向量繪圖框架，可操作路徑、貝茲曲線與互動圖形。',['Canvas','向量']],
['Three.js','https://threejs.org/','graphics','建立網頁 3D 場景、模型、材質、燈光與動畫。',['JavaScript','3D']],
['PixiJS','https://pixijs.com/','graphics','高效能 2D 繪圖引擎，適合遊戲、互動畫面與大量精靈圖呈現。',['JavaScript','2D']],
['particles.js','https://vincentgarreau.com/particles.js/','graphics','製作粒子背景、連線與滑鼠互動效果。',['JavaScript','粒子']],
['Matter.js','https://brm.io/matter-js/','graphics','2D 物理引擎，可模擬重力、碰撞與剛體運動。',['JavaScript','物理引擎']],
['Lottie','https://github.com/airbnb/lottie-web','graphics','在網頁播放從 After Effects 經工具匯出的 JSON 動畫。',['JavaScript','JSON 動畫']],
['Typed.js','https://mattboldt.com/demos/typed-js/','graphics','模擬逐字輸入、刪除與循環切換文字的打字機效果。',['JavaScript','文字效果']],
['Interact.js','https://interactjs.io/','interaction','為元素加入拖曳、調整尺寸與多點觸控手勢。',['JavaScript','拖曳']],
['SweetAlert2','https://sweetalert2.github.io/','interaction','製作可自訂的提示、確認與輸入對話框。',['JavaScript','彈窗']],
['clipboard.js','https://clipboardjs.com/','interaction','為按鈕加入複製文字至剪貼簿的功能。',['JavaScript','剪貼簿']],
['Chart.js','https://www.chartjs.org/','data','製作長條圖、折線圖、圓餅圖等資料視覺化圖表。',['Canvas','圖表']],
['DataTables','https://datatables.net/','data','為網頁表格加入搜尋、排序、分頁與資料載入功能。',['JavaScript','資料表格']],
['FullCalendar','https://fullcalendar.io/','data','建立可互動的事件日曆，適合行程、活動與排程介面。',['JavaScript','日曆']],
['SheetJS','https://sheetjs.com/','data','讀取、處理與匯出 Excel、CSV 等試算表資料。',['Excel','CSV']],
['Tone.js','https://tonejs.github.io/','audio','網頁音訊框架，可製作合成器、音效與音樂節奏排程。',['Web Audio','音訊']],
['Javascript i18n core','https://code.essoduke.org/i18n/','audio','管理多語系文字、語言切換與字串變數替換。',['JavaScript','i18n']],
['cdnjs','https://cdnjs.com/','resources','提供開源 JavaScript、CSS 與字型資源的 CDN，方便直接引用。',['CDN','開源']],
['JQ22','https://www.jq22.com/','resources','收集 jQuery、JavaScript、CSS 元件與網頁效果範例的資源站。',['jQuery','範例']],
['老陳打碼／cpengx','https://cpengx.com/','resources','Three.js 教學與素材資源站。依原截圖收錄，網站內容尚未核對。',['Three.js','教學']],
['PNGTree','https://zh.pngtree.com/','assets','搜尋透明背景 PNG、向量插畫、PSD 與設計範本，適合海報、簡報與視覺製作。',['PNG','PSD','向量','範本']],
['Freepik（現 Magnific）','https://www.freepik.com/','assets','提供向量、照片、PSD 等設計素材與 AI 創作工具；原 Freepik 網址目前導向 Magnific。',['向量','照片','PSD','AI 圖像']],
['PNGEgg','https://www.pngegg.com/','assets','搜尋透明背景 PNG 圖像，方便製作合成圖片與排版裝飾。',['PNG','透明背景']],
['Flaticon','https://www.flaticon.com/','ui','搜尋圖示、貼圖與動態圖示，提供 SVG、PNG 等格式，適合網站與介面設計。',['圖示','SVG','PNG','動態圖示'],'visual-assets'],
['illustAC','https://zh-tw.ac-illust.com/','assets','收集多種風格的插畫與向量素材，適合簡報、海報與日系視覺設計。',['插畫','向量','日系']],
['Pixabay','https://pixabay.com/','stock','搜尋照片、插畫、向量、影片、音樂與音效，集中尋找多媒體創作素材。',['照片','影片','音樂','音效']],
['Pexels','https://www.pexels.com/zh-tw/','stock','提供攝影照片與影片素材，適合網站主視覺、社群內容與影片剪輯。',['照片','影片','高畫質']],
['Unsplash','https://unsplash.com/','stock','以攝影照片為主的圖庫，適合尋找網站大圖、背景與視覺靈感。',['照片','攝影','背景']],
['Haikei','https://app.haikei.app/','design','線上產生波浪、幾何圖形、漸層與不規則形狀，可匯出 SVG 或 PNG 背景。',['SVG','背景產生器','漸層']],
['Adobe Express','https://www.adobe.com/tw/express/create/banner','design','使用線上編輯器與範本製作橫幅、海報、傳單及社群圖片。',['線上編輯','海報','社群','範本']],
['花瓣網','https://huaban.com/','inspiration','收藏與探索視覺作品，建立排版、插畫、品牌與平面設計的靈感圖板。',['靈感圖板','平面設計','排版']],
['Pinterest','https://www.pinterest.com/','inspiration','搜尋並收藏圖片與創作點子，利用圖板整理風格、配色與版面參考。',['靈感圖板','視覺參考','排版']],
['Dribbble','https://dribbble.com/','inspiration','瀏覽設計師分享的 UI、品牌、插畫與動態作品，尋找介面與視覺風格參考。',['UI/UX','品牌','插畫','動態設計']],
['Behance','https://www.behance.net/','inspiration','探索完整的設計專案與作品集，涵蓋平面、品牌、UI/UX、攝影及動畫。',['作品集','品牌','UI/UX','平面設計']],
['FreebieFlux','https://freebieflux.com/','assets','彙整 UI Kits、線框稿、Mockup 與網頁範本，方便尋找 Figma 等設計工具資源。',['Figma','UI Kit','Mockup','範本']],
['Landingfolio','https://www.landingfolio.com/','inspiration','收集登陸頁設計案例、元件與範本，適合參考網站版面與行銷頁配置。',['登陸頁','網頁設計','元件'],'web-inspiration'],
['FrontCodes','https://front.codes/','resources','提供前端介面效果與 CodePen 範例，方便參考互動元件與 CSS 實作。',['HTML','CSS','CodePen','互動範例']],
['The FWA','https://thefwa.com/','inspiration','展示獲獎網站與數位互動作品，適合探索創意網頁、動態效果與互動體驗。',['網頁設計','設計獎項','互動體驗'],'web-inspiration'],
['Pigment','https://pigment.shapefactory.co/','colors','探索雙色配色組合，調整色彩的明暗與飽和程度，快速尋找主色與背景搭配。',['配色','雙色','色票']],
['Coolors','https://coolors.co/','colors','快速產生與探索調色盤，適合建立品牌、網站與插畫的配色方案。',['配色產生器','調色盤','色票']],
['Adobe Color','https://color.adobe.com/zh/create/color-wheel','colors','透過互動色輪建立配色，也能從圖片擷取色彩並檢查色彩對比。',['色輪','圖片取色','對比度']],
['Color Hunt','https://colorhunt.co/','colors','瀏覽精選配色組合，依風格與主題尋找網站、品牌或插畫的色彩靈感。',['配色靈感','色票','調色盤']],
['Flat UI Colors','https://flatuicolors.com/','colors','提供扁平化風格與不同地區主題的調色盤，方便選色與複製色碼。',['扁平設計','調色盤','色碼']],
['FontsFree','https://fontsfree.net/','fonts','依風格搜尋與預覽字型，包含襯線、手寫及展示字體；使用範圍依各字型授權而定。',['字型下載','英文字型','字型預覽']],
['PKstep 字型資源','https://www.pkstep.com/free-commercial-font-download/','fonts','彙整繁體中文、英文與日文字型的介紹與下載連結。原截圖兩筆先合併為此資源入口。',['字型整理','繁體中文','英文字型','日文字型']],
['Font.Download','https://font.download/','fonts','搜尋、預覽與下載不同風格的字型，依各字型頁面確認個人或商業使用範圍。',['字型下載','字型預覽','字型收藏']],
['Sketchfab','https://sketchfab.com/','models','線上瀏覽、旋轉與檢視 3D 模型，探索創作者作品及可下載的模型資源。',['3D','模型','線上預覽']],
['GSAP','https://gsap.com/','graphics','JavaScript 動畫工具，可用時間軸編排網頁元素、SVG 與文字動畫，並搭配捲動互動效果。',['JavaScript','動畫','時間軸','捲動互動']],
['iLoveIMG 圖片壓縮','https://www.iloveimg.com/zh-tw/compress-image','image-tools','線上批次壓縮 JPG、PNG、SVG 與 GIF 圖片，縮小檔案容量，方便網站上傳與分享。',['圖片壓縮','批次處理','JPG','PNG']],
['PiliApp PNG 轉 WebP','https://tw.piliapp.com/webp/from-png/','image-tools','在瀏覽器內將 PNG、JPG 等圖片轉為 WebP，支援批次處理，不需上傳檔案。',['WebP','格式轉換','批次處理','本機處理']],
['FotoJet 拼圖','https://www.fotojet.com/tw/apps/?entry=collage','design','使用拼圖範本組合多張照片，可搭配文字與版面調整，製作照片拼貼及社群圖片。',['照片拼貼','拼圖','範本','線上編輯']],
['Photoroom 去背','https://www.photoroom.com/tools/background-remover','image-tools','自動辨識照片主體並移除背景，適合製作商品圖、人像去背與透明背景素材。',['AI 去背','背景移除','商品圖','透明背景'],'ai-image'],
['Canva 背景移除','https://www.canva.com/features/background-remover/','image-tools','線上移除圖片背景，可接著在 Canva 中調整邊緣、加入背景、文字與設計元素。',['AI 去背','背景移除','Canva','線上編輯'],'ai-image'],
['CodeFormer 人臉修復','https://huggingface.co/spaces/sczhou/CodeFormer','image-tools','使用 AI 修復模糊或低畫質照片中的人臉，提升臉部細節；可在線上示範頁調整修復效果。',['AI 修復','人臉修復','照片增強','Hugging Face'],'ai-image'],
['Free3D','https://free3d.com/zh/','models','搜尋與下載人物、建築、交通工具等 3D 模型，提供免費與付費素材及多種模型格式。',['3D','模型下載','Blender','FBX']],
['Coding.Tools HTML 壓縮','https://coding.tools/tw/html-minifier.html','resources','將 HTML 程式碼壓縮為較精簡的內容，移除多餘格式與註解，方便複製或下載使用。',['HTML','程式碼壓縮','網頁優化'],'utility-code'],
['PiliApp 影片壓縮','https://tw.piliapp.com/video/compress/','video-tools','直接在瀏覽器中壓縮影片，可調整畫質與解析度並匯出 MP4，支援批次處理且不需上傳檔案。',['影片壓縮','MP4','批次處理','本機處理']],
['Redraw AI','https://www.redrawai.co.kr/studio','ai-render','整合 AI 渲染、圖片編輯與圖片轉 3D，可將建築草圖、空間視圖或產品照片轉為設計成果。',['AI 渲染','建築設計','圖片轉 3D','圖片編輯']],
['Vibe3D','https://app.vibe3d.ai/projects','ai-render','將建築與室內設計視圖轉為 AI 渲染圖，可調整材質、燈光與局部細節，整理專案提案視覺。',['AI 渲染','室內設計','建築視覺化','材質燈光']],
['ShaderGradient','https://shadergradient.co/','design','建立可自訂色彩、形狀與動態的 3D 漸層背景，可搭配 Figma、Framer 與 React 使用。',['動態漸層','3D 背景','Figma','Framer','React']],
['Brik','https://brik.space/','design','以 AI 協助建立可調整參數的設計工具，探索圖片效果、動態文字與 3D 場景等創作。',['AI 設計','工具產生器','動態文字','圖片效果'],'ai-design'],
['Spline','https://spline.design/','3d-design','在瀏覽器中建立 3D 場景、材質、動畫與互動效果，支援協作並嵌入網站或應用程式。',['3D 設計','互動場景','動畫','網站嵌入']],
['Teamily AI','https://teamily.ai/','ai-work','結合對話、AI 助理與協作工作空間，可協助研究、整理文件、製作簡報與處理團隊工作。',['AI 助理','團隊協作','文件簡報','研究整理']],
['Paper Animator','https://paperanimator.com/','video-tools','將照片製成紙張剪貼、撕邊與摺疊展開動畫，也提供動態文字範本，可匯出 MP4 或透明 PNG。',['紙張動畫','照片動畫','動態文字','MP4']],
['Framer 網站範本','https://www.framer.com/marketplace/templates/','assets','瀏覽 Framer 社群的免費與付費網站範本，適合建立作品集、品牌網站、產品介紹與登陸頁。',['Framer','網站範本','作品集','登陸頁'],'web-inspiration'],
['DeeVid AI','https://deevid.ai/zh-TW/home','video-tools','透過文字、圖片或既有影片生成 AI 影片，可加入動態效果、轉換風格，製作社群短片與創意影片。',['AI 影片','文字轉影片','圖片轉影片','影片風格轉換'],'ai-video'],
['Uiverse','https://uiverse.io/','ui','社群製作的開源 UI 元件庫，可探索按鈕、輸入框、卡片與載入效果，並取得 HTML/CSS、Tailwind 或 React 等實作。',['UI 元件','HTML/CSS','Tailwind CSS','React']],
['Details.so Inspo','https://www.details.so/inspo','inspiration','精選網站與介面設計靈感，適合觀察版面配置、互動細節與視覺風格，整理下一個專案的參考。',['網頁設計','UI/UX','互動細節','版面參考'],'web-inspiration'],
['PulsoIcon','https://pulsoicon.com/','ui','提供具個別動態效果的圖示，可預覽並整合至 React、Vue 等專案，為按鈕與導覽加入互動回饋。',['動態圖示','React','Vue','微互動']],
['MotionSites','https://motionsites.ai/','inspiration','收集網站、登陸頁與介面設計案例及可直接使用的 AI 提示詞，協助發想版面與生成網站。',['AI 提示詞','登陸頁','網頁設計','設計靈感'],'web-inspiration'],
['Navbar Gallery','https://www.navbar.gallery/','inspiration','專門收集網站導覽設計，包含固定導覽列、下拉選單、Mega Menu、側邊欄與全螢幕選單等案例。',['導覽列','Navbar','選單設計','Mega Menu'],'web-inspiration'],
['Footer Design','https://www.footer.design/','inspiration','精選網站頁尾設計，可依排版、風格與動態等特徵探索案例，參考品牌資訊與連結的呈現方式。',['頁尾','Footer','網頁排版','設計案例'],'web-inspiration'],
['CTA Gallery','https://www.cta.gallery/','inspiration','收集行動呼籲設計案例，包含按鈕、表單、訂閱、下載與彈窗，方便參考轉換區塊的視覺與文案。',['CTA','行動呼籲','按鈕設計','轉換設計'],'web-inspiration'],
['Google Gemini','https://gemini.google.com/app?hl=zh-TW','ai-work','Google 的 AI 助理，可協助問答、寫作、資料整理、程式撰寫與圖片理解，適合學習及日常工作。',['AI 助理','寫作','資料整理','Google']],
['TinyPNG','https://tinypng.com/','image-tools','線上壓縮 PNG、JPEG、WebP 等圖片，減少檔案容量，方便網站圖片最佳化與分享。',['圖片壓縮','PNG','JPEG','WebP']],
['Hero Patterns','https://heropatterns.com/','design','提供可重複鋪排的 SVG 背景圖樣，可調整前景、背景色與透明度，取得 CSS 或下載 SVG。',['SVG','背景圖樣','CSS','重複圖樣']],
['Animista','https://animista.net/play/basic/rotate-scale','graphics','線上預覽與調整 CSS 動畫，設定時間、緩動、延遲及循環，再產生可使用的動畫程式碼。',['CSS 動畫','動畫產生器','緩動','旋轉縮放']],
['Material Design 3 色彩系統','https://m3.material.io/styles/color/system/overview','colors','Google 的介面色彩設計指南，說明主色、表面與文字等色彩角色，以及深淺色主題的配色原則。',['Material Design','色彩系統','設計指南','深淺色主題']],
['Gradient Hunt','https://gradienthunt.com/linear','colors','探索線性漸層配色與色彩靈感，適合為網站、介面與視覺設計尋找漸層背景組合。',['線性漸層','配色靈感','背景','色票']],
['WebGradients','https://webgradients.com/','colors','收集可直接使用的漸層背景，提供色碼與 CSS，方便套用到網站區塊及介面設計。',['漸層','CSS','背景','色碼']],
['uiGradients','https://uigradients.com/#ServQuick','colors','瀏覽漸層配色並取得色碼與 CSS，適合尋找網站背景和介面主視覺的色彩搭配。',['漸層','CSS','色碼','配色靈感']],
['Squoosh','https://squoosh.app/','image-tools','在瀏覽器內壓縮與轉換圖片，可調整編碼品質、比較前後畫質，圖片不需上傳。',['圖片壓縮','格式轉換','畫質比較','本機處理']],
['Napkin AI','https://www.napkin.ai/','ai-work','將文字內容轉成可編輯的圖解、流程圖、心智圖與圖表，方便製作簡報及說明文件。',['AI 圖解','流程圖','心智圖','簡報圖表'],'ai-design'],
['Claude','https://claude.ai/','ai-work','Anthropic 的 AI 助理，可協助寫作、分析文件、撰寫程式與整理想法，並建立互動內容。',['AI 助理','文件分析','寫作','程式開發']],
['Luma AI／Dream Machine','https://lumalabs.ai/app','video-tools','透過文字或圖片生成影片，探索動態場景、鏡頭與影片風格，適合短片和視覺創作。',['AI 影片','文字轉影片','圖片轉影片','視覺創作'],'ai-video'],
['Google Stitch','https://stitch.google.com/','design','使用文字描述或圖片參考產生網站與 App 介面，可反覆調整 UI 設計並探索互動原型。',['AI 介面設計','UI/UX','原型設計','Google'],'ai-design'],
['lihi','https://lihi.io/','link-tools','建立品牌短網址與 QR Code，可替換目標網址、進行 A/B 分流測試並追蹤點擊數據。',['短網址','QR Code','A/B 測試','行銷追蹤']],
['卡斯伯免費音效庫','https://www.casper.tw/sound-effects/zh-tw/','audio','可搜尋、試聽並下載免費 MP3 音效，涵蓋環境音、動物聲、遊戲與介面提示音。',['免費音效','MP3','環境音','介面音效'],'visual-assets'],
['Aceternity UI','https://ui.aceternity.com/components','web-ui','提供 React 與 Next.js 介面元件，可預覽動態背景、互動卡片與文字特效，並取得實作程式碼。',['React','Next.js','UI 元件','動態效果']],
['React Bits','https://reactbits.dev/get-started/index','web-ui','收錄可預覽並整合至 React 專案的動態元件，涵蓋文字動畫、互動介面與背景特效。',['React','UI 元件','文字動畫','背景特效']],
['Anime.js','https://animejs.com/','web-motion','JavaScript 網頁動畫函式庫，可用時間軸編排動畫，並以捲動觸發效果。',['JavaScript','網頁動畫','時間軸','捲動動畫']],
['HyperFrames Studio','https://hyperframes.studio/?src=studio-home-hero','ai-video','以 AI 協助製作與編輯由 HTML 驅動的影片，可預覽並調整影片專案。',['AI 影片','HTML 轉影片','影片編輯']],
['Remotion Elements','https://www.remotion.dev/elements/','web-motion','提供可整合到 Remotion 專案的影片元件，包含字幕、圖表、背景與文字特效。',['Remotion','影片元件','字幕','動態圖形']],
['GSAP Skills','https://github.com/greensock/gsap-skills','web-motion','GreenSock 為 AI 程式助理提供的官方技能，涵蓋 GSAP 動畫模式、時間軸與外掛用法。',['GSAP','AI 技能','網頁動畫','時間軸']],
['Video Shotcraft','https://vincentwei1021.github.io/video-shotcraft/','ai-video','提供以 Remotion 製作產品宣傳影片的 AI 技能，並展示可搜尋的分鏡與動態範例。',['Remotion','AI 技能','分鏡','產品影片']],
['LottieFiles Motion Design Skill','https://github.com/LottieFiles/motion-design-skill','web-motion','為 AI 助理整理動態設計原則，說明介面動畫的節奏、緩動與動作編排。',['LottieFiles','AI 技能','介面動畫','緩動']],
['Story to Hand-Drawn Video','https://github.com/gnipbao/story-to-handdrawn-video','ai-video','將中文故事或依序排列的圖片製成手繪日記漫畫風格的靜音 MP4。',['AI 技能','手繪動畫','故事影片','MP4']],
['15 種 MG 動態設計風格','https://vincentwei1021.github.io/mg-styles-15/','visual-inspiration','展示 15 種 AI 以程式製作的動態設計風格，附成片、風格說明、提示詞與原始碼。',['MG 動畫','設計靈感','提示詞','原始碼']]
];

const originalEntries = new Map();
window.SEED_TOOLS = entries.map(([name,url,category,description,tags,newCategory],i)=>{
  const id = 'seed-'+i;
  const nextCategory = newCategory ?? legacyCategories[category] ?? category;
  const nextTags = [...new Set(tags.map(tag=>tagNames.get(tag) ?? tag))];
  originalEntries.set(id,{category,tags,nextCategory,nextTags});
  return {id,name,url,category:nextCategory,description,tags:nextTags,favorite:false,createdAt:i};
});

window.migrateToolMetadata = ({id,category,tags}) => {
  const fallback = legacyCategories[category];
  if (typeof fallback !== 'string') return {category,tags};
  const original = originalEntries.get(id);
  if (original?.category !== category) return {category:fallback,tags};
  const defaultTags = tags.length===original.tags.length && tags.every((tag,i)=>tag===original.tags[i]);
  return {category:original.nextCategory,tags:defaultTags?original.nextTags:tags};
};
})();
