// English / Chinese switch.
// The page is written in English. Each Chinese string is keyed by the exact
// English HTML it replaces, so when English text in index.html changes, update
// its key here too; text without a match simply stays in English.
(function () {
  var MAIL = '<a href="mailto:ltao2@kennesaw.edu">ltao2@kennesaw.edu</a>';
  var ZH = {
    // navigation and hero
    'Sensing': '感知', 'Demos': '演示', 'Specs': '参数', 'Build': '制作', 'Contact': '联系', 'Paper': '论文',
    'A fingertip tactile sensor that feels pressure, sliding force and temperature, and keeps its own surface warm like skin.':
      '装在机器人指尖的触觉传感器：能感知压力、滑动力和温度，表面还能像皮肤一样保持温热。',
    'Build your own': '自己动手做',
    'Watch the overview': '观看总览视频',
    'Assembled': '装配', 'Exploded': '展开',
    'Drag to rotate. Point at a part to name it.': '拖动可旋转，指向零件可查看名称。',
    "What's inside, top to bottom": '内部结构（从上到下）',
    'Contact surface': '接触面', 'Dragon Skin 10 silicone, about the size of a quarter': 'Dragon Skin 10 硅胶，约一枚 25 美分硬币大小',
    'Thermistor': '热敏电阻', '100 kΩ bead just under the surface': '100 kΩ，紧贴表面下方',
    'Heating wire': '加热丝', '2 W nichrome coil that holds 30–34 °C': '2 W 镍铬丝，维持 30–34 °C',
    'Shear frame': '剪切力框架', 'Four 20 × 12 mm piezoresistive films': '四片 20 × 12 mm 压阻薄膜',
    'Magnet body': '磁铁硅胶体', 'Five 5 × 2 mm neodymium magnets in silicone': '硅胶内嵌五颗 5 × 2 mm 钕磁铁',
    'Springs': '弹簧', 'Keep the magnet-to-sensor gap constant': '保持磁铁与传感器的间距稳定',
    'Sensor board': '传感器电路板', '26 × 26 mm PCB with five Hall-effect sensors': '26 × 26 mm PCB，带五个霍尔传感器',
    'Normal force': '法向力', 'Shear force': '剪切力', 'Temperature': '温度',

    // sensing
    'Three senses in one fingertip module': '一个指尖模块，三种感知',
    'Each layer is made separately and then assembled. The modular design keeps assembly and repair simple.':
      '各层分别制作，再组装成一体。模块化设计让装配和维修都更简单。',
    'Pressing the silicone moves five embedded magnets toward five single-axis Hall-effect sensors. Their readings give how hard and where the surface is pressed.':
      '按压硅胶时，内嵌的五颗磁铁会靠近五个单轴霍尔传感器。根据读数就能知道按压的力度和位置。',
    'When something drags across the surface, the silicone pushes against the frame walls. A piezoresistive film on each wall turns that push into a sideways force in two directions.':
      '物体在表面拖动时，硅胶会挤压框架内壁。每面内壁上的压阻薄膜测量这股推力，得出两个方向的侧向力。',
    'A thermistor reads the surface temperature while a heating wire underneath warms it. The controller switches and modulates the heater to hold the surface steady.':
      '热敏电阻读取表面温度，下方的加热丝为表面加热。控制器调节加热功率，让表面温度保持稳定。',
    'Range': '量程', 'Sensors': '传感器', 'Holds': '恒温范围', 'Accuracy': '精度',
    '6 N at a point, over 12 N across the surface': '单点 6 N，整面大于 12 N',
    '5 × TI DRV5056': '5 个 TI DRV5056',
    '±10 N on both axes': '两轴均为 ±10 N',
    '4 film piezoresistors': '4 片薄膜压阻传感器',
    '30–34 °C, 33 °C by default': '30–34 °C，默认 33 °C',
    '0.23 °C mean absolute error after calibration': '标定后平均绝对误差 0.23 °C',

    // hands
    'Made to fit robot hands': '为机器人手而设计',
    'The frame mounts directly on the Allegro Hand and the LEAP Hand. The layered design scales to other sizes.':
      '框架可直接安装在 Allegro Hand 和 LEAP Hand 上，分层设计也可以缩放到其他尺寸。',
    'Four Bio-Skins on a LEAP Hand, all streaming at once.': 'LEAP Hand 上的四个 Bio-Skin 同时传输数据。',
    'LEAP Hand with Bio-Skin fingertips': '指尖装有 Bio-Skin 的 LEAP Hand',
    'Next to a US quarter': '与 25 美分硬币对比',

    // warm
    'Warm to the touch': '触感温热',
    'Most tactile sensors sit at room temperature. Bio-Skin heats itself to about the temperature of a human fingertip, for two reasons.':
      '大多数触觉传感器只有室温。Bio-Skin 会把自己加热到接近人类指尖的温度，原因有两个。',
    'Robots that work next to people should not feel cold to the touch. And because the surface starts warm, the rate it cools on contact says what it touched. Metal pulls the surface down to 29 °C within seconds. Plastic drops to about 31.6 °C and recovers. Cardboard and cloth change it by only about 0.4 °C.':
      '第一，在人身边工作的机器人，摸起来不应该是冰冷的。第二，表面本来就是温热的，所以接触物体后降温的快慢能反映物体的材质：金属会在几秒内把表面降到 29 °C；塑料会降到约 31.6 °C，然后回升；纸板和布料只带来约 0.4 °C 的变化。',
    'Thermal camera views. Right: the one fingertip fitted with Bio-Skin reads 32.1 °C.':
      '热成像画面。右图：唯一装有 Bio-Skin 的指尖为 32.1 °C。',

    // cross check
    'It notices when its readings are off': '读数异常，它能察觉',
    'Normal force comes from magnets and shear force comes from resistive films, so a stray magnetic field affects one and not the other. Bio-Skin tracks the ratio between the two. When a press is genuine the ratio settles. When an outside magnetic field disturbs the Hall sensors, the ratio fails to settle, which shows that the force reading should not be trusted.':
      '法向力靠磁铁测量，剪切力靠压阻薄膜测量，所以外界磁场只会影响前者。Bio-Skin 持续跟踪两者的比值：真实按压时，比值会趋于稳定；外部磁场干扰霍尔传感器时，比值无法稳定，说明此时的力读数不可信。',
    'A magnet waved near the sensor. The ratio jumps the moment the field changes (3× speed).':
      '在传感器附近晃动磁铁，磁场一变化，比值立刻跳变（3 倍速播放）。',

    // demos
    'See it work': '实际演示',
    'Overview: design, calibration and tests, with narration.': '总览：设计、标定与测试（英文解说）。',
    '<strong>Grasping.</strong> Force maps live while an Allegro Hand holds a ball and a bottle.':
      '<strong>抓取。</strong>Allegro Hand 抓握球和瓶子时的实时受力图。',
    '<strong>Material recognition.</strong> Metal, plastic, paper and cloth cool the surface at different rates.':
      '<strong>材料识别。</strong>金属、塑料、纸和布料让表面降温的速度各不相同。',
    '<strong>Contact temperature.</strong> After a 10 s hold, the spot Bio-Skin touched is warm like the spot a finger touched. The original rubber fingertip leaves no visible trace.':
      '<strong>接触温度。</strong>接触 10 秒后，Bio-Skin 碰过的位置和人手指碰过的位置一样留有余温，而原装橡胶指尖没有留下可见痕迹。',

    // specs
    'Specifications': '技术参数',
    'Footprint': '外形尺寸', '26 × 26 mm board, 27.6 × 30.4 mm frame': '电路板 26 × 26 mm，框架 27.6 × 30.4 mm',
    'Up to 6 N at a point, over 12 N across the surface': '单点最高 6 N，整面大于 12 N',
    '±10 N, two axes': '±10 N，双轴',
    'Designed to sense −10 to 40 °C; holds 30–34 °C at 2 W': '设计测温范围 −10 至 40 °C；以 2 W 功率维持 30–34 °C',
    'Force error 0.26–0.47 N RMSE, R² above 0.96': '力误差 0.26–0.47 N（RMSE），R² 大于 0.96',
    'Noise': '噪声', 'About 3.8% of range on average, 4.7% at most': '平均约为量程的 3.8%，最大 4.7%',
    'Channels': '通道数', '10: five normal, four shear, one temperature': '10 个：五个法向力、四个剪切力、一个温度',
    'Sampling': '采样率', '500 Hz for the full set': '全部通道 500 Hz',
    'Electronics': '电子部分', 'ESP32-S3 with a CD74HC4067 multiplexer board': 'ESP32-S3，配 CD74HC4067 多路复用板',
    'Connection': '连接方式', 'USB or Wi-Fi': 'USB 或 Wi-Fi',
    'Interference check': '干扰检测', 'Yes, by cross-referencing normal and shear force': '支持，通过法向力与剪切力交叉比对',
    'The public firmware currently samples below 200 Hz over USB. For 500 Hz sampling and Wi-Fi, contact <a href="mailto:ltao2@kennesaw.edu?subject=Bio-Skin%20500%20Hz%20%2F%20Wi-Fi%20firmware">ltao2@kennesaw.edu</a>.':
      '目前公开的固件通过 USB 传输，采样率低于 200 Hz。如需 500 Hz 采样和 Wi-Fi，请联系 <a href="mailto:ltao2@kennesaw.edu?subject=Bio-Skin%20500%20Hz%20%2F%20Wi-Fi%20firmware">ltao2@kennesaw.edu</a>。',

    // build
    'Molds, PCB files, firmware and the parts list are on GitHub. Expect 4 to 10 hours of labor per sensor.':
      '模具、PCB 文件、固件和零件清单都在 GitHub 上。每个传感器大约需要 4 到 10 小时人工。',
    'Mold the silicone layers': '浇注硅胶层', 'Cast the thermistor, heating-wire and magnet layers in 3D-printed molds.': '用 3D 打印模具分别浇注热敏电阻层、加热丝层和磁铁层。',
    'Join the layers': '粘合各层', 'Stack the heating wire, magnets and thermistor into one silicone body.': '把加热丝层、磁铁层和热敏电阻层叠合成一个硅胶体。',
    'Solder the board': '焊接电路板', 'Place the five Hall-effect sensors, passives and the flex connector.': '焊上五个霍尔传感器、无源元件和软排线连接器。',
    'Line the frame': '贴压阻薄膜', 'Stick a piezoresistive film to each inner wall of the frame.': '在框架的每面内壁贴一片压阻薄膜。',
    'Mount the frame': '安装框架', 'Press the frame onto the board and solder the four films.': '把框架压到电路板上，焊接四片薄膜。',
    'Insert the body': '装入硅胶体', 'Solder the thermistor and heater leads, then seat the silicone in the frame.': '焊接热敏电阻和加热丝的引线，再把硅胶体放入框架。',
    'Main parts': '主要零件',
    'Hall-effect sensors': '霍尔传感器', 'Controller': '控制器',
    'Shear sensors': '剪切力传感器', '4 piezoresistive films, 20 × 12 mm': '4 片压阻薄膜，20 × 12 mm',
    'Heating element': '加热元件', 'Nichrome wire': '镍铬丝',
    'Circuit boards': '电路板', 'Custom sensor board and multiplexer board': '定制传感器板和多路复用板',
    'Magnets': '磁铁', 'Neodymium 5 × 2 mm': '钕磁铁，5 × 2 mm',
    'Silicone': '硅胶', 'Multiplexer': '多路复用器',
    'Get the files': '获取文件', 'Open the GitHub repository': '打开 GitHub 仓库',
    '<strong>Hardware:</strong> molds (STL), sensor, shear and MUX board Gerbers, parts list':
      '<strong>硬件：</strong>模具（STL），传感器板、剪切力板和多路复用板的 Gerber 文件，零件清单',
    '<strong>Firmware:</strong> ESP32-S3 sampling, heater control and raw data output over USB':
      '<strong>固件：</strong>ESP32-S3 采样、加热控制，以及通过 USB 输出原始数据',
    '<strong>Licenses:</strong> hardware under CERN-OHL-S v2, software under AGPL-3.0':
      '<strong>许可证：</strong>硬件采用 CERN-OHL-S v2，软件采用 AGPL-3.0',
    'Chinese tutorial: <a href="https://www.bilibili.com/video/BV1KD8Tz4ERr/">Bilibili</a>':
      '中文教程：<a href="https://www.bilibili.com/video/BV1KD8Tz4ERr/">Bilibili</a>',
    'Play the build tutorial': '播放制作教程',
    'Step-by-step build tutorial (6 min, YouTube).':
      '分步制作教程（6 分钟，YouTube）。也可以在 <a href="https://www.bilibili.com/video/BV1KD8Tz4ERr/">Bilibili</a> 观看中文版。',

    // contact form
    'Contact us': '联系我们',
    'Ask about sensors for your robot hand, 500 Hz and Wi-Fi firmware, or working together. Your message goes straight to Dr. Lingfeng Tao, who leads the project.':
      '想为你的机器人手配传感器，需要 500 Hz 和 Wi-Fi 固件，或者希望合作，都可以留言。消息会直接发给项目负责人陶凌峰博士。',
    'You can also write to <a href="mailto:ltao2@kennesaw.edu">ltao2@kennesaw.edu</a>.': '也可以直接写邮件到 ' + MAIL + '。',
    'Name': '姓名', 'Your email': '你的邮箱', 'Company or university (optional)': '公司或学校（选填）', 'Message': '留言',
    'Send message': '发送留言',
    'Messages are delivered by FormSubmit, a third-party form service.': '留言通过第三方表单服务 FormSubmit 转发。',

    // paper and footer
    'Visits:': '访问次数：',
    '<strong>Contact:</strong> <a href="https://www.lingfengtao.com">Lingfeng Tao</a>, Kennesaw State University, <a href="mailto:ltao2@kennesaw.edu">ltao2@kennesaw.edu</a>':
      '<strong>联系人：</strong><a href="https://www.lingfengtao.com">陶凌峰（Lingfeng Tao）</a>，肯尼索州立大学，' + MAIL,
    'Copy': '复制',
    'Supported by the U.S. National Science Foundation under grants 2426469 and 2426470.':
      '本研究由美国国家科学基金会（NSF）资助，项目编号 2426469 和 2426470。',
    'Bio-Skin is maintained by the <a href="https://www.lingfengtao.com">Intelligent Dexterity (InDex) Lab</a>, Department of Robotics and Mechatronics Engineering, Kennesaw State University.':
      'Bio-Skin 由肯尼索州立大学机器人与机电工程系 <a href="https://www.lingfengtao.com">Intelligent Dexterity（InDex）实验室</a>维护。',
    'Questions or collaboration: <a href="mailto:ltao2@kennesaw.edu">ltao2@kennesaw.edu</a>': '咨询与合作：' + MAIL
  };

  // alt text and screen-reader labels
  var ZH_ATTR = {
    'Sections': '页面导航',
    'Interactive 3D exploded view of Bio-Skin. Drag to rotate, scroll to zoom.': 'Bio-Skin 可交互 3D 爆炸图。拖动旋转，滚轮缩放。',
    'Exploded render of the Bio-Skin layers': 'Bio-Skin 各层的爆炸渲染图',
    'Explode the layers apart': '展开各层',
    'LEAP Hand with Bio-Skin sensors on the fingertips': '指尖装有 Bio-Skin 传感器的 LEAP Hand',
    'Bio-Skin next to a US quarter for scale': 'Bio-Skin 与 25 美分硬币的大小对比',
    'Thermal camera image of a Bio-Skin sensor with its surface between 33.7 and 36.2 °C': 'Bio-Skin 传感器的热成像图，表面温度在 33.7 到 36.2 °C 之间',
    'Thermal image of a robot hand: the fingertip with Bio-Skin reads 32.1 °C while other fingertips are cold': '机器人手的热成像图：装有 Bio-Skin 的指尖为 32.1 °C，其他指尖是冷的',
    'Three 3D-printed molds holding the thermistor, heating wire and magnets in silicone': '三个 3D 打印模具，硅胶中分别嵌有热敏电阻、加热丝和磁铁',
    'Silicone layers being stacked into one body': '各硅胶层叠合成一体',
    'Sensor PCB with Hall-sensor footprints and the FPC connector': '传感器 PCB、霍尔传感器和 FPC 连接器',
    'Piezoresistive film strips placed on the inside of the printed frame': '压阻薄膜条贴在打印框架内侧',
    'Frame mounted on the PCB': '框架安装在 PCB 上',
    'Finished Bio-Skin sensor with its flex cable': '带软排线的 Bio-Skin 成品',
    'Play the build tutorial video': '播放制作教程视频'
  };

  var TITLE_ZH = 'Bio-Skin | 开源恒温触觉传感器';
  var DESC_ZH = 'Bio-Skin 是一款用于机器人手的开源触觉传感器，可测量法向力、剪切力和温度，并让表面保持皮肤温度。';

  var root = document.documentElement;
  var btn = document.getElementById('lang-toggle');
  var desc = document.querySelector('meta[name="description"]');
  var titleEn = document.title, descEn = desc.content;
  var texts = [], attrs = [];

  document.querySelectorAll('nav a, main p, main a.btn, main button:not([data-layer]), label, .model-controls span, .layer-list span, .legend span, h2, h3, dt, dd, figcaption, th, td, .plain li, .yt-play span, footer p, .visits-label')
    .forEach(function (el) {
      var zh = ZH[el.innerHTML.replace(/\s+/g, ' ').trim()];
      if (zh) { texts.push([el, el.innerHTML, zh]); }
    });
  document.querySelectorAll('[alt], [aria-label]').forEach(function (el) {
    ['alt', 'aria-label'].forEach(function (a) {
      var en = el.getAttribute(a);
      if (en && ZH_ATTR[en]) { attrs.push([el, a, en, ZH_ATTR[en]]); }
    });
  });

  function apply(lang) {
    var zh = lang === 'zh';
    texts.forEach(function (t) { t[0].innerHTML = zh ? t[2] : t[1]; });
    attrs.forEach(function (t) { t[0].setAttribute(t[1], zh ? t[3] : t[2]); });
    document.title = zh ? TITLE_ZH : titleEn;
    desc.content = zh ? DESC_ZH : descEn;
    root.lang = zh ? 'zh-CN' : 'en';
    btn.textContent = zh ? 'EN' : '中文';
    btn.lang = zh ? 'en' : 'zh-CN';
    btn.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    document.dispatchEvent(new Event('langchange'));
  }

  // ?lang=zh or ?lang=en in the link wins, then the saved choice, then the browser language.
  var lang = new URLSearchParams(location.search).get('lang');
  if (lang !== 'zh' && lang !== 'en') {
    lang = null;
    try { lang = localStorage.getItem('lang'); } catch (e) {}
  }
  if (lang !== 'zh' && lang !== 'en') { lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en'; }
  apply(lang);

  btn.addEventListener('click', function () {
    lang = lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    // keep a shared ?lang= link from undoing the choice on reload
    var u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.set('lang', lang); history.replaceState(null, '', u); }
    apply(lang);
  });
})();
