/* DINGSUN TECHNOLOGY — Lightweight Navigation & 3D Demo Runtime (v5.6)
 * Zero external dependencies, zero cookies, zero tracking.
 */
(function () {
  "use strict";
  var toggleBtn = document.querySelector("[data-menu-toggle]");
  var navWrap = document.querySelector("[data-nav-wrap]");
  if (toggleBtn && navWrap) {
    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      navWrap.classList.toggle("is-open", !expanded);
    });
  }

  document.addEventListener("click", function (e) {
    var target = e.target && e.target.closest ? e.target : null;
    if (!target) return;

    var stationTab = target.closest("[data-hero-station-tab]");
    if (stationTab) {
      var key = stationTab.getAttribute("data-hero-station-tab");
      var showcase = stationTab.closest(".hero-twin-showcase");
      if (showcase && key) {
        showcase.querySelectorAll("[data-hero-station-tab]").forEach(function (btn) {
          var active = btn.getAttribute("data-hero-station-tab") === key;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
        showcase.querySelectorAll("[data-hero-twin-panel]").forEach(function (panel) {
          var active = panel.getAttribute("data-hero-twin-panel") === key;
          panel.classList.toggle("is-active", active);
        });
        if (window.__initTwinDemos) {
          window.__initTwinDemos(showcase);
        }
        requestAnimationFrame(function () {
          window.dispatchEvent(new Event("resize"));
        });
      }
      return;
    }

    var relayToggle = target.closest("[data-relay-toggle]");
    if (relayToggle) {
      var relayBox = relayToggle.closest(".relay-featured");
      var relayBody = relayBox ? relayBox.querySelector("[data-relay-body]") : null;
      if (relayBody) {
        var isOpen = relayBody.classList.toggle("is-open");
        relayToggle.setAttribute("aria-expanded", String(isOpen));
        window.dispatchEvent(new Event("resize"));
      }
      return;
    }

    var stageCard = target.closest(".stage-card");
    if (stageCard) {
      var previewCanvas = document.getElementById("preview-canvas");
      var isMobile = window.innerWidth <= 640 || (previewCanvas && previewCanvas.classList.contains("preview-mobile"));
      var hitLink = target.closest("a");
      if (isMobile && (!hitLink || !stageCard.contains(hitLink))) {
        stageCard.classList.toggle("is-expanded");
        window.dispatchEvent(new Event("resize"));
      }
    }
  });
})();

Object.assign(window.__TWIN_CUSTOM_SCENES || (window.__TWIN_CUSTOM_SCENES = {}), (function () {
  var CONCEPT = {"zh":"概念模型 · 模拟数据","en":"Conceptual Model · Simulated Data","id":"Model Konseptual · Data Simulasi"};
  var HUD_META = {"zh":{"farmLeftTitle":"选中地块模拟巡检","farmRightTitle":"AI 处置建议与人工复核","farmPicker":"快速切换地块节点","compLeftTitle":"当前节点“货物身份证”","compRightTitle":"核查清单与独立声明","compPicker":"快速切换溯源/合规节点","disclaimerTitle":"重要声明","disclaimerText":"DINGSUN 协助日常合规记录与认证前准备；本身不颁发证书，不替代政府审批、认证机构和律师意见；我们自身尚未获得 ISCC 认证，认证决定由独立第三方机构作出。"},"en":{"farmLeftTitle":"Selected Plot Patrol Status","farmRightTitle":"AI Action Prompt \u0026 Sign-off","farmPicker":"Quick-select plot node","compLeftTitle":"Batch \"ID Card\" Dossier","compRightTitle":"Checklist \u0026 Boundary Note","compPicker":"Quick-select station or pillar","disclaimerTitle":"Important Note","disclaimerText":"DINGSUN helps clients prepare daily compliance records; we do not issue certificates or replace government approvals, certification bodies, or legal advice. DINGSUN is not yet ISCC-certified; certification decisions are made by independent third-party bodies."},"id":{"farmLeftTitle":"Status Patroli Blok Terpilih","farmRightTitle":"Saran AI \u0026 Konfirmasi Mandor","farmPicker":"Pilih blok kebun","compLeftTitle":"\"Kartu Identitas\" Batch Titik Ini","compRightTitle":"Daftar Berkas \u0026 Batasan","compPicker":"Pilih titik rantai / pilar","disclaimerTitle":"Catatan Penting","disclaimerText":"DINGSUN membantu klien menata catatan kepatuhan harian dan persiapan sertifikasi; tidak menerbitkan sertifikat dan tidak menggantikan persetujuan pemerintah, lembaga sertifikasi, maupun nasihat hukum. DINGSUN belum memiliki sertifikasi ISCC; keputusan dibuat lembaga pihak ketiga independen."}};
  var FARM_I18N = {"zh":{"eyebrow":"交互式 3D 沙盘 · 源头巡园","heading":"把整座种植园装进一张活地图：巡园、成熟度、土壤一目了然","lead":"用无人机航拍与土壤体检联动，把各片区的病虫害预警、果串成熟度与补肥提醒集中呈现（概念模型 · 模拟数据）。","tabs":[{"kicker":"演示一 · 3D 巡园沙盘","title":"种植园地块与无人机巡园 3D 沙盘"},{"kicker":"演示二 · 熟度与土壤","title":"果串成熟度与土壤补肥分布图"}],"kpis":[{"num":"6 块","lbl":"监控区块 A1–C2（模拟）"},{"num":"2 处","lbl":"病虫/缺苗预警（模拟）"},{"num":"2 区","lbl":"待采/补肥提醒（模拟）"}],"badges":["无人机定期巡飞（模拟）","病虫害早发现","收储水分查验","地块源头台账"],"conceptBadge":"概念模型 · 模拟数据","canvasAria":"AI 农场 3D 种植园巡园沙盘画布","hintBar":"左键拖拽旋转 · 滚轮缩放 · 点击 3D 地块查看巡检状态","fullscreen":"全屏查看","exitFullscreen":"退出全屏","modeLabel":"🎛 切换 3D 演示模式","note":"说明：本 3D 沙盘演示种植园日常巡检、熟度提醒与收储联动流程；地块编号、航线与监测值均为概念模型 · 模拟数据，无人机飞行按当地规定办理。"},"en":{"eyebrow":"Interactive 3D Sandbox · Upstream Estate","heading":"One living estate map for patrols, fruit ripeness, and soil care","lead":"Combine drone patrol imagery and soil checks into one 3D view so field teams act before losses spread (Conceptual Model · Simulated Data).","tabs":[{"kicker":"Demo 01 · 3D Patrol","title":"3D Estate Plots \u0026 Drone Patrol Sandbox"},{"kicker":"Demo 02 · Ripeness \u0026 Soil","title":"Fruit Ripeness \u0026 Soil Nutrient Distribution"}],"kpis":[{"num":"6 Blocks","lbl":"Monitored A1–C2 (Sim.)"},{"num":"2 Spots","lbl":"Pest / Gap Alerts (Sim.)"},{"num":"2 Zones","lbl":"Pick / Soil Care (Sim.)"}],"badges":["Routine Drone Sweep (Sim.)","Early Pest Flag","Depot Moisture Check","Plot Origin Ledger"],"conceptBadge":"Conceptual Model · Simulated Data","canvasAria":"AI Farm 3D plantation patrol sandbox canvas","hintBar":"Drag to orbit 3D · Scroll to zoom · Click plots to inspect","fullscreen":"Fullscreen","exitFullscreen":"Exit Fullscreen","modeLabel":"🎛 Switch 3D Mode","note":"Note: This 3D sandbox demonstrates patrol workflows and alert routing. Block codes, flight paths, and readings are Conceptual Model · Simulated Data; drone flights follow local rules."},"id":{"eyebrow":"Model 3D Interaktif · Kebun Hulu","heading":"Satu peta hidup kebun untuk patroli drone, kematangan buah, dan kondisi tanah","lead":"Gabungkan patroli drone dan pengecekan tanah dalam satu tampilan 3D agar tim cepat bertindak sebelum hama atau buah lewat matang menyebar (Model Konseptual · Data Simulasi).","tabs":[{"kicker":"Demo 01 · Patroli 3D","title":"Model 3D Blok Kebun \u0026 Patroli Drone"},{"kicker":"Demo 02 · Panen \u0026 Tanah","title":"Peta Kematangan Buah \u0026 Kebutuhan Pupuk Tanah"}],"kpis":[{"num":"6 Blok","lbl":"Terpantau A1–C2 (Sim.)"},{"num":"2 Titik","lbl":"Hama / Kosong (Sim.)"},{"num":"2 Area","lbl":"Panen / Pupuk (Sim.)"}],"badges":["Patroli Drone Rutin (Sim.)","Deteksi Dini Hama","Cek Kadar Air Gudang","Buku Asal Blok"],"conceptBadge":"Model Konseptual · Data Simulasi","canvasAria":"Kanvas model 3D patroli perkebunan AI untuk Perkebunan","hintBar":"Seret putar 3D · Gulir untuk zoom · Klik blok untuk cek","fullscreen":"Layar Penuh","exitFullscreen":"Keluar Layar Penuh","modeLabel":"🎛 Pilih Mode 3D","note":"Catatan: Model 3D ini memperagakan alur patroli kebun dan pengingat tindakan. Kode blok, jalur terbang, dan angka merupakan Model Konseptual · Data Simulasi; penerbangan drone mengikuti aturan setempat."}};
  var COMP_I18N = {"zh":{"eyebrow":"交互式 3D 沙盘 · 全链路溯源","heading":"从田间地头到装船出货：每批货一张“身份证”，五类合规一次管清","lead":"用 3D 全链路沙盘串起五个溯源站点与五大合规要点，让审计、买家和内部自查随时调得出、对得上（概念模型 · 模拟数据）。","tabs":[{"kicker":"演示一 · 全流程溯源","title":"从源头地块到装船出货 · 全流程 3D 溯源沙盘"},{"kicker":"演示二 · 五大合规要点","title":"工厂五大合规要点与证照到期沙盘"}],"kpis":[{"num":"5 站","lbl":"地块到装船串联（模拟）"},{"num":"4 批","lbl":"在检模拟批次（模拟）"},{"num":"3 + 2","lbl":"待补单证 / 到期预警"}],"badges":["一货一卡可追溯（模拟）","不颁发证书 · 第三方独立裁决","时间地点照片留痕"],"conceptBadge":"概念模型 · 模拟数据","canvasAria":"合规与认证 3D 全链路溯源与合规沙盘画布","hintBar":"左键拖拽旋转 · 滚轮缩放 · 点击 3D 节点查看“身份证”档案","fullscreen":"全屏查看","exitFullscreen":"退出全屏","modeLabel":"🎛 切换 3D 演示模式","note":"说明：本 3D 沙盘展示追溯结构与证照预警机制；所有批次号、时间、坐标及单证项数均为概念模型 · 模拟数据。"},"en":{"eyebrow":"Interactive 3D Sandbox · End-to-End Traceability","heading":"From plantation plot to port vessel: one batch \"ID card\" across five compliance pillars","lead":"Explore the 5-station traceability chain and 5 compliance pillars in 3D so audits and buyer checks stay organized (Conceptual Model · Simulated Data).","tabs":[{"kicker":"Demo 01 · Supply Chain","title":"Plot to Port Shipment · Full-Chain 3D Traceability"},{"kicker":"Demo 02 · 5 Pillars","title":"5 Compliance Pillars \u0026 Permit Expiry Sandbox"}],"kpis":[{"num":"5 Nodes","lbl":"Plot to Port Chain (Sim.)"},{"num":"4 Lots","lbl":"Active Sample Lots (Sim.)"},{"num":"3 + 2","lbl":"Pending Docs / Expiry"}],"badges":["Batch ID Card (Sim.)","Independent 3rd-Party Decisions","Geotagged Photo Trail"],"conceptBadge":"Conceptual Model · Simulated Data","canvasAria":"Compliance and certification 3D traceability sandbox canvas","hintBar":"Drag to orbit 3D · Scroll to zoom · Click nodes for Batch ID dossier","fullscreen":"Fullscreen","exitFullscreen":"Exit Fullscreen","modeLabel":"🎛 Switch 3D Mode","note":"Note: This 3D sandbox demonstrates traceability records and expiry alerts. Batch IDs, timestamps, coordinates, and item counts are Conceptual Model · Simulated Data."},"id":{"eyebrow":"Model 3D Interaktif · Ketertelusuran Penuh","heading":"Dari blok kebun sampai pengapalan: satu \"kartu identitas\" batch dan lima pilar kepatuhan","lead":"Lihat alur 5 titik serah terima dan 5 pilar kepatuhan pabrik dalam tampilan 3D agar berkas audit dan pembeli selalu tertib (Model Konseptual · Data Simulasi).","tabs":[{"kicker":"Demo 01 · Rantai Pasok","title":"Dari Kebun hingga Kapal · Model 3D Ketertelusuran Penuh"},{"kicker":"Demo 02 · 5 Pilar","title":"5 Pilar Kepatuhan Pabrik \u0026 Pengingat Masa Berlaku Izin"}],"kpis":[{"num":"5 Titik","lbl":"Kebun ke Kapal (Sim.)"},{"num":"4 Batch","lbl":"Batch Simulasi Aktif"},{"num":"3 + 2","lbl":"Berkas Kurang / Izin"}],"badges":["Kartu Identitas Batch (Sim.)","Keputusan Pihak Ketiga","Foto \u0026 Koordinat Waktu Nyata"],"conceptBadge":"Model Konseptual · Data Simulasi","canvasAria":"Kanvas model 3D ketertelusuran Kepatuhan \u0026 Sertifikasi","hintBar":"Seret putar 3D · Gulir untuk zoom · Klik titik untuk kartu batch","fullscreen":"Layar Penuh","exitFullscreen":"Keluar Layar Penuh","modeLabel":"🎛 Pilih Mode 3D","note":"Catatan: Model 3D ini memperagakan alur ketertelusuran dan pengingat izin. Nomor batch, waktu, koordinat, dan jumlah berkas adalah Model Konseptual · Data Simulasi."}};
  var FARM_SPOTS = [{"id":"plot-b1","code":"B1","x":-44,"y":24,"z":34,"r":22,"status":"amber","color":"#F59E0B","label":{"zh":"B1 主产区","en":"Plot B1","id":"Blok B1"}},{"id":"plot-a2","code":"A2","x":54,"y":24,"z":-50,"r":22,"status":"red","color":"#EF4444","label":{"zh":"A2 东区","en":"Plot A2","id":"Blok A2"}},{"id":"plot-a1","code":"A1","x":-48,"y":24,"z":-50,"r":21,"status":"green","color":"#42BA12","label":{"zh":"A1 北区","en":"Plot A1","id":"Blok A1"}},{"id":"plot-b2","code":"B2","x":54,"y":24,"z":34,"r":21,"status":"green","color":"#42BA12","label":{"zh":"B2 中区","en":"Plot B2","id":"Blok B2"}},{"id":"plot-c1","code":"C1","x":-120,"y":30,"z":-10,"r":21,"status":"blue","color":"#38BDF8","label":{"zh":"C1 西坡","en":"Plot C1","id":"Blok C1"}},{"id":"plot-c2","code":"C2","x":-120,"y":30,"z":60,"r":21,"status":"amber","color":"#F59E0B","label":{"zh":"C2 南坡","en":"Plot C2","id":"Blok C2"}},{"id":"depot","code":"Depot","x":134,"y":28,"z":26,"r":23,"status":"blue","color":"#22D3EE","label":{"zh":"收储点","en":"Depot","id":"Gudang"}}];
  var COMP_S0_SPOTS = [{"id":"node-plot","code":"01","x":-146,"y":24,"z":16,"r":22,"status":"green","color":"#42BA12","label":{"zh":"01 种植地块","en":"01 Plot","id":"01 Kebun"}},{"id":"node-depot","code":"02","x":-73,"y":24,"z":-14,"r":22,"status":"amber","color":"#F59E0B","label":{"zh":"02 收集站","en":"02 Depot","id":"02 Kumpul"}},{"id":"node-mill","code":"03","x":0,"y":28,"z":12,"r":24,"status":"blue","color":"#38BDF8","label":{"zh":"03 加工车间","en":"03 Mill","id":"03 Olah"}},{"id":"node-tank","code":"04","x":73,"y":26,"z":-14,"r":23,"status":"blue","color":"#22D3EE","label":{"zh":"04 储罐区","en":"04 Tanks","id":"04 Tangki"}},{"id":"node-port","code":"05","x":146,"y":24,"z":16,"r":22,"status":"green","color":"#42BA12","label":{"zh":"05 港口装船","en":"05 Port","id":"05 Kapal"}}];
  var COMP_S1_SPOTS = [{"id":"pillar-export","code":"ESG","x":-110,"y":40,"z":-38,"r":22,"status":"amber","color":"#F59E0B","label":{"zh":"可持续与出口","en":"Export/ESG","id":"Ekspor/ESG"}},{"id":"pillar-quality","code":"QC","x":-30,"y":40,"z":-62,"r":22,"status":"green","color":"#42BA12","label":{"zh":"质量与产品","en":"Quality/SNI","id":"Mutu/SNI"}},{"id":"pillar-hse","code":"K3","x":58,"y":42,"z":-38,"r":22,"status":"red","color":"#EF4444","label":{"zh":"安全生产 K3","en":"HSE / K3","id":"K3 Kerja"}},{"id":"pillar-env","code":"ENV","x":-60,"y":38,"z":52,"r":22,"status":"blue","color":"#22D3EE","label":{"zh":"环境保护","en":"Environment","id":"Lingkungan"}},{"id":"pillar-ops","code":"OPS","x":60,"y":38,"z":52,"r":22,"status":"blue","color":"#38BDF8","label":{"zh":"建设与经营","en":"Permits/Ops","id":"Izin/Operasi"}}];
  var FARM_HUDS = {"plot-b1":{"zh":{"title":"B1 主产区","badge":"优先采收 · 模拟","badgeTone":"warn","bigNum":"48h","bigSub":"接近过熟最佳采收窗口（模拟）","rows":[{"k":"无人机巡检","v":"第 14 次周期扫描"},{"k":"病虫/缺苗","v":"冠层完整 · 无异常"},{"k":"土壤水分","v":"持水正常 · 无需补肥"},{"k":"收储排期","v":"2 号磅位水分查验"}],"stats":[{"lbl":"成熟阶段","val":"9.2 / 10"},{"lbl":"水分查验","val":"待入库"}],"actions":["晨会优先调派 1 号采收班组进入 B1","出地过磅核验水分与杂质并拍照绑定批号","采收记录同步写入合规“身份证”源头区"]},"en":{"title":"Plot B1 Main","badge":"Priority Pick · Sim.","badgeTone":"warn","bigNum":"48h","bigSub":"Harvest window before over-ripening (Sim.)","rows":[{"k":"Drone Sweep","v":"Weekly Pass #14"},{"k":"Pest / Gaps","v":"Uniform canopy · Clear"},{"k":"Soil Moisture","v":"Balanced · No top-up"},{"k":"Depot Slot","v":"Bay #2 moisture check"}],"stats":[{"lbl":"Ripeness","val":"9.2 / 10"},{"lbl":"Depot QC","val":"Queued"}],"actions":["Assign Harvest Crew #1 to Plot B1 first","Log weight, moisture, and photo at depot intake","Sync origin log directly into batch ID dossier"]},"id":{"title":"Blok B1 Utama","badge":"Prioritas Panen · Sim.","badgeTone":"warn","bigNum":"48j","bigSub":"Batas panen sebelum lewat matang (Sim.)","rows":[{"k":"Patroli Drone","v":"Sapuan Mingguan #14"},{"k":"Hama / Kosong","v":"Tajuk seragam · Aman"},{"k":"Kelembapan","v":"Cukup · Tanpa pupuk"},{"k":"Titik Kumpul","v":"Jalur #2 uji kadar air"}],"stats":[{"lbl":"Kematangan","val":"9.2 / 10"},{"lbl":"Uji Gudang","val":"Terjadwal"}],"actions":["Turunkan regu panen #1 ke Blok B1 pagi ini","Catat timbangan, kadar air, dan foto masuk gudang","Hubungkan ke kartu identitas batch kepatuhan"]}},"plot-a2":{"zh":{"title":"A2 东区平地","badge":"叶斑预警 · 模拟","badgeTone":"warn","bigNum":"3 株","bigSub":"东缘冠层局部变黄待复核（模拟）","rows":[{"k":"巡检告警","v":"疑似叶斑病早期征兆"},{"k":"成熟度","v":"中熟阶段 · 暂不急采"},{"k":"排水土壤","v":"沟边略湿需防菌蔓延"},{"k":"复核期限","v":"今日 16:00 前现场确认"}],"stats":[{"lbl":"告警等级","val":"红色复核"},{"lbl":"波及范围","val":"局部边缘"}],"actions":["农艺师按坐标前往 A2 东缘实地抽叶复核","确认后定点喷施，避免整区泛喷","施药种类与剂量拍照记入 A2 植保台账"]},"en":{"title":"Plot A2 East","badge":"Leaf-Spot Alert · Sim.","badgeTone":"warn","bigNum":"3 Palms","bigSub":"East-edge yellowing flagged for review (Sim.)","rows":[{"k":"Pest Alert","v":"Suspected early leaf-spot"},{"k":"Ripeness","v":"Mid-stage · Not due yet"},{"k":"Soil \u0026 Drain","v":"Damp edge near drain"},{"k":"Due Time","v":"Verify on site today"}],"stats":[{"lbl":"Alert Level","val":"Red Check"},{"lbl":"Scope","val":"Edge Only"}],"actions":["Send agronomist to pinned east-edge coordinates","Treat only confirmed palms to prevent spread","Save spray type, dose, and photo in plot ledger"]},"id":{"title":"Blok A2 Timur","badge":"Peringatan Hama · Sim.","badgeTone":"warn","bigNum":"3 Titik","bigSub":"Tajuk sisi timur menguning perlu cek (Sim.)","rows":[{"k":"Dugaan Hama","v":"Indikasi awal bercak daun"},{"k":"Kematangan","v":"Setengah matang · Tunda"},{"k":"Tanah \u0026 Parit","v":"Sisi parit agak lembap"},{"k":"Batas Cek","v":"Verifikasi langsung hari ini"}],"stats":[{"lbl":"Status Pin","val":"Cek Merah"},{"lbl":"Sebaran","val":"Tepi Timur"}],"actions":["Kirim petugas ke koordinat sisi timur Blok A2","Semprot terarah setelah terkonfirmasi lapangan","Catat bahan, dosis, dan foto di buku blok A2"]}},"plot-a1":{"zh":{"title":"A1 北区地块","badge":"长势正常 · 模拟","badgeTone":"ok","bigNum":"4–6 天","bigSub":"预计接续 B1 进入采收窗口（模拟）","rows":[{"k":"巡检覆盖","v":"冠层浓绿 · 无病斑"},{"k":"土壤体检","v":"养分水分位于参考区间"},{"k":"排班状态","v":"接续 B1 顺延采收"},{"k":"源头档案","v":"地块边界坐标完整"}],"stats":[{"lbl":"成熟阶段","val":"7.6 / 10"},{"lbl":"合规档案","val":"已齐"}],"actions":["待 B1 采收结束后顺延调入采收班组","保持本周常规巡飞追踪果串转色"]},"en":{"title":"Plot A1 North","badge":"Healthy · Sim.","badgeTone":"ok","bigNum":"4–6 d","bigSub":"Next harvest window after Plot B1 (Sim.)","rows":[{"k":"Patrol Check","v":"Healthy canopy · Clear"},{"k":"Soil Status","v":"Moisture \u0026 NPK balanced"},{"k":"Queue Order","v":"Scheduled right after B1"},{"k":"Origin Proof","v":"Plot polygon verified"}],"stats":[{"lbl":"Ripeness","val":"7.6 / 10"},{"lbl":"Origin File","val":"Ready"}],"actions":["Queue harvest crew right after B1 finishes","Keep standard weekly drone sweep active"]},"id":{"title":"Blok A1 Utara","badge":"Sehat · Sim.","badgeTone":"ok","bigNum":"4–6 hr","bigSub":"Antre panen berikutnya usai Blok B1 (Sim.)","rows":[{"k":"Patroli","v":"Tajuk hijau sehat · Aman"},{"k":"Kondisi Tanah","v":"Kelembapan \u0026 hara stabil"},{"k":"Urutan Panen","v":"Menyusul setelah B1"},{"k":"Arsip Blok","v":"Poligon kebun lengkap"}],"stats":[{"lbl":"Kematangan","val":"7.6 / 10"},{"lbl":"Arsip Asal","val":"Lengkap"}],"actions":["Jadwalkan regu panen setelah Blok B1 selesai","Lanjutkan patroli drone mingguan rutin"]}},"plot-b2":{"zh":{"title":"B2 中区地块","badge":"生长稳定 · 模拟","badgeTone":"ok","bigNum":"正常","bigSub":"近期追肥已生效 · 关注邻界（模拟）","rows":[{"k":"巡飞检测","v":"长势均衡无倒伏"},{"k":"成熟进度","v":"中段发育 · 下周再检"},{"k":"邻界警戒","v":"紧邻 A2 需查交界两行"}],"stats":[{"lbl":"成熟阶段","val":"6.4 / 10"},{"lbl":"土壤复测","val":"下周"}],"actions":["若 A2 确认叶斑病，同步检查 B2 北界 2 行","按月归档除草与追肥记录"]},"en":{"title":"Plot B2 Mid","badge":"Steady · Sim.","badgeTone":"ok","bigNum":"Stable","bigSub":"Recent fertilizer absorbed; border watch active (Sim.)","rows":[{"k":"Patrol Check","v":"Balanced row growth"},{"k":"Ripeness","v":"Mid-stage · Check next wk"},{"k":"Border Watch","v":"Monitor rows near A2"}],"stats":[{"lbl":"Ripeness","val":"6.4 / 10"},{"lbl":"Soil Retest","val":"Next Wk"}],"actions":["Inspect 2 shared boundary rows if A2 confirms spot","Update monthly weeding \u0026 fertilizer log"]},"id":{"title":"Blok B2 Tengah","badge":"Stabil · Sim.","badgeTone":"ok","bigNum":"Stabil","bigSub":"Pemupukan terakhir terserap · pantau batas (Sim.)","rows":[{"k":"Patroli","v":"Pertumbuhan merata"},{"k":"Kematangan","v":"Tahap sedang · Cek pekan dpn"},{"k":"Batas Blok","v":"Pantau 2 baris tepi A2"}],"stats":[{"lbl":"Kematangan","val":"6.4 / 10"},{"lbl":"Cek Tanah","val":"Pekan Dpn"}],"actions":["Periksa 2 baris perbatasan bila A2 positif bercak","Perbarui catatan rawat dan pupuk bulanan"]}},"plot-c1":{"zh":{"title":"C1 西坡缺苗区","badge":"缺苗补植 · 模拟","badgeTone":"warn","bigNum":"6 处","bigSub":"航拍识别北坡空穴缺苗点（模拟）","rows":[{"k":"巡检发现","v":"北侧坡台缺苗漏种 6 穴"},{"k":"土壤状况","v":"保水尚可 · 补植配基肥"},{"k":"成活追踪","v":"补种坐标已标记留档"}],"stats":[{"lbl":"待补苗数","val":"6–8 株"},{"lbl":"土壤状态","val":"正常"}],"actions":["从苗圃调配 8 株壮苗前往标记坐标补植","补植后拍照回传关闭缺苗告警"]},"en":{"title":"Plot C1 Slope","badge":"Replant Gaps · Sim.","badgeTone":"warn","bigNum":"6 Spots","bigSub":"Empty planting spots flagged on terrace (Sim.)","rows":[{"k":"Detection","v":"6 missing-seedling gaps"},{"k":"Soil Check","v":"Moisture fair · Add compost"},{"k":"Tracking","v":"Coordinates pinned in ledger"}],"stats":[{"lbl":"Seedlings","val":"6–8 pcs"},{"lbl":"Moisture","val":"Fair"}],"actions":["Dispatch 8 nursery seedlings to pinned C1 spots","Upload post-plant photo to clear gap alert"]},"id":{"title":"Blok C1 Lereng","badge":"Titik Kosong · Sim.","badgeTone":"warn","bigNum":"6 Titik","bigSub":"Terdeteksi titik tanam kosong di teras (Sim.)","rows":[{"k":"Temuan Drone","v":"6 lubang tanam kosong"},{"k":"Tanah","v":"Cukup lembap · Beri kompos"},{"k":"Pelacakan","v":"Koordinat ditandai di buku"}],"stats":[{"lbl":"Bibit Sulam","val":"6–8 btg"},{"lbl":"Kelembapan","val":"Cukup"}],"actions":["Siapkan 8 bibit ke koordinat Blok C1","Unggah foto usai tanam untuk tutup pengingat"]}},"plot-c2":{"zh":{"title":"C2 南坡土壤区","badge":"偏干补肥 · 模拟","badgeTone":"warn","bigNum":"偏干","bigSub":"表层含水与钾氮偏弱需补肥（模拟）","rows":[{"k":"土壤体检","v":"水分偏低 · 钾素偏弱"},{"k":"长势反馈","v":"叶片微卷 · 发育偏慢"},{"k":"处方建议","v":"覆草保墒 + 定量追肥"}],"stats":[{"lbl":"水分状态","val":"偏低"},{"lbl":"建议动作","val":"本周补肥"}],"actions":["利用空果串在树盘覆草保墒","按分区处方定量追肥并登记用量"]},"en":{"title":"Plot C2 South","badge":"Soil Care · Sim.","badgeTone":"warn","bigNum":"Dry","bigSub":"Low topsoil moisture \u0026 K deficit (Sim.)","rows":[{"k":"Soil Profile","v":"Dry topsoil · Low potassium"},{"k":"Canopy","v":"Mild curl · Slower growth"},{"k":"Advice","v":"EFB mulch + targeted NPK"}],"stats":[{"lbl":"Moisture","val":"Low"},{"lbl":"Action","val":"Feed Wkly"}],"actions":["Spread empty fruit bunch mulch around root rings","Log fertilizer batch, dose, and date in C2 ledger"]},"id":{"title":"Blok C2 Selatan","badge":"Perlu Pupuk · Sim.","badgeTone":"warn","bigNum":"Kering","bigSub":"Tanah teras kering \u0026 kalium rendah (Sim.)","rows":[{"k":"Profil Tanah","v":"Kadar air \u0026 kalium rendah"},{"k":"Tajuk","v":"Daun agak gulung · Lambat"},{"k":"Saran","v":"Mulsa TKKS + pupuk terarah"}],"stats":[{"lbl":"Kelembapan","val":"Rendah"},{"lbl":"Tindakan","val":"Pupuk"}],"actions":["Tebar mulsa TKKS di piringan akar untuk tahan air","Catat dosis dan tanggal pemupukan ke buku C2"]}},"depot":{"zh":{"title":"园区收储点","badge":"水分查验 · 模拟","badgeTone":"ok","bigNum":"2 号位","bigSub":"预留接收 B1 果串过磅水分查验（模拟）","rows":[{"k":"查验项目","v":"过磅 + 水分 + 杂质核对"},{"k":"查验单据","v":"批次查验单自动带照片"},{"k":"下游衔接","v":"直通合规“货物身份证”"}],"stats":[{"lbl":"查验方式","val":"逐车登记"},{"lbl":"混批防呆","val":"分堆隔离"}],"actions":["每车入库先测水分与熟度再分堆","保持源头地块号随货同行，不混批"]},"en":{"title":"Estate Depot","badge":"Intake QC · Sim.","badgeTone":"ok","bigNum":"Bay #2","bigSub":"Reserved for B1 weighbridge \u0026 moisture check (Sim.)","rows":[{"k":"Intake Check","v":"Weight + moisture + impurity"},{"k":"Batch Sheet","v":"Auto-tagged with photo"},{"k":"Downstream","v":"Feeds batch ID origin log"}],"stats":[{"lbl":"QC Mode","val":"Per Load"},{"lbl":"Segregation","val":"Isolated"}],"actions":["Test moisture and ripeness before stacking loads","Keep plot origin ID attached without mixing lots"]},"id":{"title":"Titik Kumpul","badge":"Uji Kadar Air · Sim.","badgeTone":"ok","bigNum":"Slot #2","bigSub":"Disiapkan untuk timbang \u0026 uji air Blok B1 (Sim.)","rows":[{"k":"Uji Masuk","v":"Timbang + kadar air + kotoran"},{"k":"Lembar Batch","v":"Terbit otomatis dengan foto"},{"k":"Tahap Lanjut","v":"Terhubung ke kartu batch"}],"stats":[{"lbl":"Metode Uji","val":"Per Muatan"},{"lbl":"Pemisahan","val":"Terpisah"}],"actions":["Cek kematangan dan kadar air tiap muatan masuk","Pertahankan kode blok asal tanpa tercampur"]}}};
  var COMP_HUDS = {"node-plot":{"zh":{"title":"01 种植地块 · 源头零毁林","badge":"SAMPLE-BATCH-001","badgeTone":"ok","bigNum":"零毁林","bigSub":"地块多边形坐标与时间照片已绑定（模拟）","rows":[{"k":"源头去向","v":"合作区块 B1 → 02 收集站"},{"k":"经手记录","v":"园长采收签收 · 封签 #F-108"},{"k":"碳排核查","v":"基线核验通过（模拟）"},{"k":"时间照片","v":"10-12 08:15 · 含坐标照片"}],"checks":["[已齐] 地块坐标与权属证明","[已齐] 采收农事台账","[核对中] 源头运单匹配磅单"]},"en":{"title":"01 Plantation Plot","badge":"SAMPLE-BATCH-001","badgeTone":"ok","bigNum":"Zero-Def.","bigSub":"Plot polygon \u0026 geotagged loading photo linked (Sim.)","rows":[{"k":"Origin → Next","v":"Block B1 → 02 Depot (14 km)"},{"k":"Custodian","v":"Supervisor sign-off · #F-108"},{"k":"Carbon / EUDR","v":"Baseline verified (Sim.)"},{"k":"Geo \u0026 Photo","v":"10-12 08:15 · Site photo"}],"checks":["[Ready] Plot polygon \u0026 tenure file","[Ready] Field work \u0026 input log","[Review] Dispatch slip vs. depot weight"]},"id":{"title":"01 Blok Kebun","badge":"SAMPLE-BATCH-001","badgeTone":"ok","bigNum":"Bebas Def.","bigSub":"Poligon kebun \u0026 foto muat terhubung (Sim.)","rows":[{"k":"Asal → Tujuan","v":"Blok B1 → 02 Titik Kumpul"},{"k":"Penanggung Jwb","v":"Paraf mandor · Segel #F-108"},{"k":"Karbon / EUDR","v":"Verifikasi dasar lolos (Sim.)"},{"k":"Waktu \u0026 Foto","v":"10-12 08:15 · Foto koordinat"}],"checks":["[Lengkap] Poligon \u0026 alas hak lahan","[Lengkap] Catatan panen \u0026 pupuk","[Dicek] Surat jalan cocok timbangan"]}},"node-depot":{"zh":{"title":"02 收集站 · 过磅建卡","badge":"待补 1 项 · 模拟","badgeTone":"warn","bigNum":"18.4 t","bigSub":"过磅计量 + 水分 FFA 化验已录（模拟）","rows":[{"k":"源头去向","v":"01 地块 → 03 加工车间 (38 km)"},{"k":"经手记录","v":"站长签收 · 运输里程记碳排"},{"k":"待补提示","v":"SIM-BATCH-002 副区坐标图"},{"k":"时间照片","v":"10-12 10:40 · 磅屏+封签照"}],"checks":["[已齐] 地磅磅单与化验单","[已齐] 收集运输碳排记录","[待补充] 欧盟批次副区坐标截图"]},"en":{"title":"02 Collection Depot","badge":"1 Pending · Sim.","badgeTone":"warn","bigNum":"18.4 t","bigSub":"Weighbridge net weight \u0026 moisture QC logged (Sim.)","rows":[{"k":"Origin → Next","v":"01 Plot → 03 Mill (38 km)"},{"k":"Custodian","v":"Depot lead · Haulage logged"},{"k":"Pending Item","v":"SIM-BATCH-002 sub-lot map"},{"k":"Geo \u0026 Photo","v":"10-12 10:40 · Scale + seal"}],"checks":["[Ready] Weighbridge ticket \u0026 lab sheet","[Ready] Haulage distance carbon log","[Pending] Sub-lot #2 EUDR snapshot"]},"id":{"title":"02 Titik Pengumpulan","badge":"Kurang 1 · Sim.","badgeTone":"warn","bigNum":"18,4 t","bigSub":"Berat bersih timbangan \u0026 uji air tercatat (Sim.)","rows":[{"k":"Asal → Tujuan","v":"01 Kebun → 03 Pabrik (38 km)"},{"k":"Penanggung Jwb","v":"Kepala titik · Jarak tercatat"},{"k":"Kurang Berkas","v":"Peta sub-blok SIM-BATCH-002"},{"k":"Waktu \u0026 Foto","v":"10-12 10:40 · Foto timbang+segel"}],"checks":["[Lengkap] Tiket timbang \u0026 hasil uji","[Lengkap] Data jarak emisi angkut","[Kurang] Tangkapan poligon sub-blok #2"]}},"node-mill":{"zh":{"title":"03 加工车间 · 加工留痕","badge":"SAMPLE-BATCH-001","badgeTone":"ok","bigNum":"平衡","bigSub":"投料质量平衡与加工能耗同步入表（模拟）","rows":[{"k":"源头去向","v":"02 收集站 → 04 储罐 T-03"},{"k":"经手记录","v":"值长投料签收 · 化验签名"},{"k":"碳排环保","v":"电耗/蒸汽/排放数据入底稿"},{"k":"时间照片","v":"10-12 15:20 · 取样报告存档"}],"checks":["[已齐] 投入产出物料平衡表","[已齐] 加工能耗与排放监测底稿","[临期预警] 锅炉/地磅定检提前 45 天"]},"en":{"title":"03 Processing Mill","badge":"SAMPLE-BATCH-001","badgeTone":"ok","bigNum":"Balanced","bigSub":"Mass balance \u0026 processing energy synced to carbon sheet (Sim.)","rows":[{"k":"Origin → Next","v":"02 Depot → 04 Tank T-03"},{"k":"Custodian","v":"Shift lead · Lab sign-off"},{"k":"Carbon \u0026 Env.","v":"Power, steam \u0026 effluent logged"},{"k":"Geo \u0026 Photo","v":"10-12 15:20 · Sample report"}],"checks":["[Ready] Input-output mass balance","[Ready] Energy \u0026 emission sheets","[Alert] Boiler \u0026 scale test due in 45d"]},"id":{"title":"03 Unit Pengolahan","badge":"SAMPLE-BATCH-001","badgeTone":"ok","bigNum":"Seimbang","bigSub":"Neraca massa \u0026 energi olah masuk tabel karbon (Sim.)","rows":[{"k":"Asal → Tujuan","v":"02 Kumpul → 04 Tangki T-03"},{"k":"Penanggung Jwb","v":"Kepala regu · Paraf uji lab"},{"k":"Karbon \u0026 Lingk.","v":"Listrik, uap \u0026 limbah tercatat"},{"k":"Waktu \u0026 Foto","v":"10-12 15:20 · Laporan sampel"}],"checks":["[Lengkap] Neraca massa masuk-keluar","[Lengkap] Energi olah \u0026 pantauan limbah","[Peringatan] Uji ketel \u0026 timbang 45 hr lagi"]}},"node-tank":{"zh":{"title":"04 储罐区 · 分罐与 K3","badge":"K3 核对中 · 模拟","badgeTone":"warn","bigNum":"T-03","bigSub":"合规专罐隔离存储 · 铅封 #TK-409（模拟）","rows":[{"k":"源头去向","v":"03 车间 → 05 港口装船泊位"},{"k":"经手记录","v":"罐区主管核对液位温度与铅封"},{"k":"隔离核查","v":"独立计量 · 严防非认证混罐"},{"k":"时间照片","v":"10-13 09:05 · 铅封+消防照"}],"checks":["[已齐] 分罐出入库台账","[已齐] 危化储存防渗堤巡检","[核对中] 月度 K3 消防水压签字"]},"en":{"title":"04 Tank Farm","badge":"K3 Review · Sim.","badgeTone":"warn","bigNum":"T-03","bigSub":"Segregated compliant tank · Seal #TK-409 (Sim.)","rows":[{"k":"Origin → Next","v":"03 Mill → 05 Port Berth"},{"k":"Custodian","v":"Supervisor verified level/seal"},{"k":"Segregation","v":"Metered separately · No mix"},{"k":"Geo \u0026 Photo","v":"10-13 09:05 · Seal + K3 photo"}],"checks":["[Ready] Segregated tank ledger","[Ready] Bund wall \u0026 hazmat sheet","[Review] Monthly K3 hydrant sign-off"]},"id":{"title":"04 Area Tangki","badge":"Cek K3 · Sim.","badgeTone":"warn","bigNum":"T-03","bigSub":"Tangki terpisah patuh · Segel #TK-409 (Sim.)","rows":[{"k":"Asal → Tujuan","v":"03 Olah → 05 Dermaga Kapal"},{"k":"Penanggung Jwb","v":"Kepala tangki cek level \u0026 segel"},{"k":"Pemisahan","v":"Tercatat terpisah · Tidak campur"},{"k":"Waktu \u0026 Foto","v":"10-13 09:05 · Foto segel + K3"}],"checks":["[Lengkap] Buku stok tangki terpisah","[Lengkap] Cek tanggul \u0026 bahan bahaya","[Dicek] Paraf K3 tekanan hidran"]}},"node-port":{"zh":{"title":"05 港口装船 · 出货交付","badge":"资料就绪 · 模拟","badgeTone":"ok","bigNum":"5 / 5","bigSub":"全链路“货物身份证”与碳排底稿齐备（模拟）","rows":[{"k":"源头去向","v":"04 储罐区 → 国际买家泊位"},{"k":"经手记录","v":"船边取样 · 提单绑定批次号"},{"k":"碳排汇总","v":"全链运输+加工碳排表一键出"},{"k":"时间照片","v":"10-14 14:30 · 封舱照片归档"}],"checks":["[已齐] 5 站电子“身份证”","[已齐] 逐批碳排放计算表底稿","[已齐] 独立第三方预审对齐清单"]},"en":{"title":"05 Port Dispatch","badge":"Pack Ready · Sim.","badgeTone":"ok","bigNum":"5 / 5","bigSub":"Full 5-node batch ID card \u0026 carbon sheet compiled (Sim.)","rows":[{"k":"Origin → Next","v":"04 Tank Farm → Vessel Berth"},{"k":"Custodian","v":"Surveyor sample · B/L linked"},{"k":"Carbon Sheet","v":"End-to-end emissions compiled"},{"k":"Geo \u0026 Photo","v":"10-14 14:30 · Hatch seal photo"}],"checks":["[Ready] 5-station batch ID dossier","[Ready] Batch carbon calculation sheet","[Ready] Third-party audit checklist"]},"id":{"title":"05 Pengapalan Kapal","badge":"Siap Audit · Sim.","badgeTone":"ok","bigNum":"5 / 5","bigSub":"Kartu identitas 5 titik \u0026 tabel karbon lengkap (Sim.)","rows":[{"k":"Asal → Tujuan","v":"04 Tangki → Kapal Tujuan Ekspor"},{"k":"Penanggung Jwb","v":"Sampel surveyor · Nomor B/L"},{"k":"Tabel Karbon","v":"Emisi kebun ke pelabuhan utuh"},{"k":"Waktu \u0026 Foto","v":"10-14 14:30 · Foto segel palka"}],"checks":["[Lengkap] Kartu identitas batch 5 titik","[Lengkap] Lembar hitung emisi karbon","[Lengkap] Daftar periksa pra-audit"]}},"pillar-export":{"zh":{"title":"支柱 01 · 可持续与出口","badge":"4 齐 / 1 核 / 1 待","badgeTone":"warn","bigNum":"4 / 1 / 1","bigSub":"单证已齐 / 核对中 / 待补充项数（模拟）","rows":[{"k":"覆盖标准","v":"ISCC / RSPO·ISPO / 零毁林"},{"k":"待办提醒","v":"SIM-BATCH-002 坐标截图补录"}],"checks":["[已齐] 质量平衡与溯源台账","[待补充] 欧盟零毁林多边形截图"]},"en":{"title":"Pillar 01 · Sustainability","badge":"4 / 1 / 1 items","badgeTone":"warn","bigNum":"4 / 1 / 1","bigSub":"Ready / Under Review / Pending items (Sim.)","rows":[{"k":"Standards","v":"ISCC, RSPO/ISPO, EUDR, Carbon"},{"k":"Action","v":"Sub-lot #2 polygon snapshot"}],"checks":["[Ready] Mass balance \u0026 origin log","[Pending] Sub-lot #2 EUDR polygon map"]},"id":{"title":"Pilar 01 · Ekspor \u0026 ESG","badge":"4 / 1 / 1 berkas","badgeTone":"warn","bigNum":"4 / 1 / 1","bigSub":"Lengkap / Dicek / Kurang berkas (Sim.)","rows":[{"k":"Cakupan","v":"ISCC, RSPO/ISPO, EUDR, Karbon"},{"k":"Tindak Lanjut","v":"Tambah peta poligon sub-blok #2"}],"checks":["[Lengkap] Neraca massa \u0026 asal usul","[Kurang] Peta poligon EUDR sub-blok #2"]}},"pillar-quality":{"zh":{"title":"支柱 02 · 质量与产品","badge":"4 齐 / 1 核 / 0 待","badgeTone":"ok","bigNum":"4 / 1 / 0","bigSub":"单证已齐 / 核对中 / 待补充项数（模拟）","rows":[{"k":"覆盖标准","v":"SNI / 清真认证 / ISO / 质检"},{"k":"状态","v":"批次水分酸价报告均已附照片"}],"checks":["[已齐] 出厂批次质检报告卷宗","[核对中] 季度计量校准对比表"]},"en":{"title":"Pillar 02 · Quality \u0026 SNI","badge":"4 / 1 / 0 items","badgeTone":"ok","bigNum":"4 / 1 / 0","bigSub":"Ready / Under Review / Pending items (Sim.)","rows":[{"k":"Standards","v":"SNI, Halal, ISO, Batch QC"},{"k":"Status","v":"Moisture \u0026 FFA lab slips saved"}],"checks":["[Ready] Outbound batch QC files","[Review] Quarterly calibration sheet"]},"id":{"title":"Pilar 02 · Mutu \u0026 SNI","badge":"4 / 1 / 0 berkas","badgeTone":"ok","bigNum":"4 / 1 / 0","bigSub":"Lengkap / Dicek / Kurang berkas (Sim.)","rows":[{"k":"Cakupan","v":"SNI, Halal, ISO, Uji Mutu Batch"},{"k":"Kondisi","v":"Hasil uji air \u0026 FFA berfoto"}],"checks":["[Lengkap] Laporan uji mutu batch","[Dicek] Rekap kalibrasi triwulan"]}},"pillar-hse":{"zh":{"title":"支柱 03 · 安全生产 K3","badge":"3 齐 / 1 核 / 1 待","badgeTone":"warn","bigNum":"3 / 1 / 1","bigSub":"单证已齐 / 核对中 / 待补充项数（模拟）","rows":[{"k":"覆盖标准","v":"K3 / 危化储存 / 消防 / 特种设备"},{"k":"临期预警","v":"锅炉地磅定检提前 45 天提醒"}],"checks":["[核对中] 储罐区月度消防水压记录","[待补充] 特种设备定检预约回执"]},"en":{"title":"Pillar 03 · Workplace K3","badge":"3 / 1 / 1 items","badgeTone":"warn","bigNum":"3 / 1 / 1","bigSub":"Ready / Under Review / Pending items (Sim.)","rows":[{"k":"Standards","v":"K3, Hazmat, Fire Control, Equip."},{"k":"Expiry Alert","v":"Boiler \u0026 scale test due in 45d"}],"checks":["[Review] Tank monthly hydrant pressure","[Pending] Special equipment booking slip"]},"id":{"title":"Pilar 03 · Keselamatan K3","badge":"3 / 1 / 1 berkas","badgeTone":"warn","bigNum":"3 / 1 / 1","bigSub":"Lengkap / Dicek / Kurang berkas (Sim.)","rows":[{"k":"Cakupan","v":"K3, Bahan Bahaya, Kebakaran, Alat"},{"k":"Peringatan","v":"Uji ketel \u0026 timbang 45 hari lagi"}],"checks":["[Dicek] Tekanan hidran bulanan tangki","[Kurang] Bukti jadwal uji alat khusus"]}},"pillar-env":{"zh":{"title":"支柱 04 · 环境保护","badge":"3 齐 / 2 核 / 0 待","badgeTone":"ok","bigNum":"3 / 2 / 0","bigSub":"单证已齐 / 核对中 / 待补充项数（模拟）","rows":[{"k":"覆盖标准","v":"AMDAL / 废水废气 / 固废联单"},{"k":"状态","v":"季度排放监测汇总复核中"}],"checks":["[已齐] 固废交接联单台账","[核对中] 季度废水废气监测汇总"]},"en":{"title":"Pillar 04 · Environment","badge":"3 / 2 / 0 items","badgeTone":"ok","bigNum":"3 / 2 / 0","bigSub":"Ready / Under Review / Pending items (Sim.)","rows":[{"k":"Standards","v":"AMDAL, Effluent \u0026 Air, Waste"},{"k":"Status","v":"Quarterly emission logs in review"}],"checks":["[Ready] Solid waste transfer manifests","[Review] Quarterly effluent \u0026 air pack"]},"id":{"title":"Pilar 04 · Lingkungan","badge":"3 / 2 / 0 berkas","badgeTone":"ok","bigNum":"3 / 2 / 0","bigSub":"Lengkap / Dicek / Kurang berkas (Sim.)","rows":[{"k":"Cakupan","v":"AMDAL, Air Limbah \u0026 Udara, Limbah"},{"k":"Kondisi","v":"Laporan emisi triwulan dicek"}],"checks":["[Lengkap] Manifest limbah padat","[Dicek] Laporan limbah cair \u0026 udara"]}},"pillar-ops":{"zh":{"title":"支柱 05 · 建设与经营","badge":"4 齐 / 0 核 / 1 待","badgeTone":"warn","bigNum":"4 / 0 / 1","bigSub":"单证已齐 / 核对中 / 待补充项数（模拟）","rows":[{"k":"覆盖标准","v":"竣工资料 / 执照 / 合同与 BPJS"},{"k":"提醒","v":"新入职人员 BPJS 登记页待归档"}],"checks":["[已齐] 建设竣工与经营许可主档","[待补充] 本月新签用工 BPJS 扫描件"]},"en":{"title":"Pillar 05 · Permits \u0026 Ops","badge":"4 / 0 / 1 items","badgeTone":"warn","bigNum":"4 / 0 / 1","bigSub":"Ready / Under Review / Pending items (Sim.)","rows":[{"k":"Standards","v":"Building Docs, Licenses, BPJS"},{"k":"Reminder","v":"Upload new staff BPJS scan"}],"checks":["[Ready] Building \u0026 operating permits","[Pending] Monthly staff BPJS scans"]},"id":{"title":"Pilar 05 · Izin \u0026 Operasi","badge":"4 / 0 / 1 berkas","badgeTone":"warn","bigNum":"4 / 0 / 1","bigSub":"Lengkap / Dicek / Kurang berkas (Sim.)","rows":[{"k":"Cakupan","v":"IMB/PBG, Izin Usaha, Kerja \u0026 BPJS"},{"k":"Pengingat","v":"Unggah pindaian BPJS karyawan baru"}],"checks":["[Lengkap] Dokumen gedung \u0026 izin usaha","[Kurang] Berkas BPJS pegawai baru"]}}};

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normLang(lang) {
    var v = String(lang || "zh").toLowerCase();
    if (v.indexOf("zh") === 0) return "zh";
    if (v.indexOf("id") === 0) return "id";
    return "en";
  }

  function makeProjector(w, h, yaw, pitch, zoom) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var cp = Math.cos(pitch), sp = Math.sin(pitch);
    var dist = 720;
    var spanW = w > 900 ? (w - 490) : w;
    var base = Math.min(Math.max(260, spanW) * 0.92, h * 1.38) / 410 * (zoom || 1);
    return function (x, y, z) {
      var x1 = x * cy - z * sy;
      var z1 = x * sy + z * cy;
      var y2 = y * cp - z1 * sp;
      var z2 = y * sp + z1 * cp;
      var k = dist / Math.max(120, dist - z2);
      return {
        x: w * 0.5 + x1 * k * base,
        y: h * 0.54 - y2 * k * base,
        z: z2,
        s: k * base
      };
    };
  }

  function paintBackdrop(ctx, w, h, proj, labelText) {
    var g = ctx.createRadialGradient(w * 0.5, h * 0.35, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    g.addColorStop(0, "#132D47");
    g.addColorStop(1, "#091522");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.10)";
    ctx.lineWidth = 1;
    var gx;
    for (gx = -180; gx <= 180; gx += 36) {
      var a = proj(gx, 0, -120), b = proj(gx, 0, 120);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    var gz;
    for (gz = -120; gz <= 120; gz += 40) {
      var c = proj(-180, 0, gz), d = proj(180, 0, gz);
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();
    }

    ctx.save();
    ctx.font = "700 10.5px -apple-system, BlinkMacSystemFont, sans-serif";
    var tw = ctx.measureText(labelText).width;
    var bx = Math.max(14, w * 0.5 - (tw + 20) * 0.5);
    var by = 44;
    ctx.fillStyle = "rgba(217, 119, 6, 0.16)";
    ctx.strokeStyle = "rgba(251, 191, 36, 0.4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(bx, by, tw + 20, 22, 999);
    else ctx.rect(bx, by, tw + 20, 22);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FCD34D";
    ctx.fillText(labelText, bx + 10, by + 15);
    ctx.restore();
  }

  function pushBox(q, proj, cx, cy, cz, sx, sy, sz, cols, strokeCol) {
    var hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
    var pts = [
      proj(cx - hx, cy - hy, cz - hz),
      proj(cx + hx, cy - hy, cz - hz),
      proj(cx + hx, cy - hy, cz + hz),
      proj(cx - hx, cy - hy, cz + hz),
      proj(cx - hx, cy + hy, cz - hz),
      proj(cx + hx, cy + hy, cz - hz),
      proj(cx + hx, cy + hy, cz + hz),
      proj(cx - hx, cy + hy, cz + hz)
    ];
    var faces = [
      { idx: [4, 7, 6, 5], col: cols.top, bias: 0.2 },
      { idx: [7, 3, 2, 6], col: cols.front, bias: 0 },
      { idx: [5, 1, 0, 4], col: cols.back || cols.front, bias: 0 },
      { idx: [6, 2, 1, 5], col: cols.side, bias: 0 },
      { idx: [4, 0, 3, 7], col: cols.left || cols.side, bias: 0 },
      { idx: [0, 1, 2, 3], col: cols.bottom || cols.side, bias: -0.2 }
    ];
    for (var i = 0; i < faces.length; i++) {
      var f = faces[i];
      var p0 = pts[f.idx[0]], p1 = pts[f.idx[1]], p2 = pts[f.idx[2]], p3 = pts[f.idx[3]];
      var cross = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      if (cross < -0.5) {
        var zAvg = (p0.z + p1.z + p2.z + p3.z) * 0.25 + f.bias;
        q.push({
          z: zAvg,
          draw: (function (a, b, c, d, fillCol, sCol) {
            return function (ct) {
              ct.beginPath();
              ct.moveTo(a.x, a.y);
              ct.lineTo(b.x, b.y);
              ct.lineTo(c.x, c.y);
              ct.lineTo(d.x, d.y);
              ct.closePath();
              ct.fillStyle = fillCol;
              ct.fill();
              if (sCol) {
                ct.strokeStyle = sCol;
                ct.lineWidth = 1;
                ct.stroke();
              }
            };
          })(p0, p1, p2, p3, f.col, strokeCol)
        });
      }
    }
  }

  function pushCylinder(q, proj, cx, cy, cz, r, h, topCol, sideA, sideB, strokeCol) {
    var segs = 14;
    var topPts = [];
    var botPts = [];
    var i;
    for (i = 0; i < segs; i++) {
      var ang = (i / segs) * Math.PI * 2;
      var px = cx + Math.cos(ang) * r;
      var pz = cz + Math.sin(ang) * r;
      botPts.push(proj(px, cy, pz));
      topPts.push(proj(px, cy + h, pz));
    }
    for (i = 0; i < segs; i++) {
      var nxt = (i + 1) % segs;
      var t0 = topPts[i], b0 = botPts[i], b1 = botPts[nxt], t1 = topPts[nxt];
      var cross = (b0.x - t0.x) * (b1.y - t0.y) - (b0.y - t0.y) * (b1.x - t0.x);
      if (cross < -0.2) {
        var fillC = (i % 2 === 0) ? sideA : sideB;
        var zz = (t0.z + b0.z + b1.z + t1.z) * 0.25;
        q.push({
          z: zz,
          draw: (function (a, b, c, d, fc, sc) {
            return function (ct) {
              ct.beginPath();
              ct.moveTo(a.x, a.y);
              ct.lineTo(b.x, b.y);
              ct.lineTo(c.x, c.y);
              ct.lineTo(d.x, d.y);
              ct.closePath();
              ct.fillStyle = fc;
              ct.fill();
              if (sc) {
                ct.strokeStyle = sc;
                ct.lineWidth = 0.7;
                ct.stroke();
              }
            };
          })(t0, b0, b1, t1, fillC, strokeCol)
        });
      }
    }
    var topZ = 0;
    for (i = 0; i < segs; i++) topZ += topPts[i].z;
    topZ = topZ / segs + 0.5;
    q.push({
      z: topZ,
      draw: function (ct) {
        ct.beginPath();
        ct.moveTo(topPts[0].x, topPts[0].y);
        for (var k = 1; k < segs; k++) ct.lineTo(topPts[k].x, topPts[k].y);
        ct.closePath();
        ct.fillStyle = topCol;
        ct.fill();
        ct.strokeStyle = strokeCol || "#7DD3FC";
        ct.lineWidth = 1.1;
        ct.stroke();
      }
    });
  }

  function pushPalmTree(q, proj, x, y, z, scale, crownCol) {
    var pBase = proj(x, y, z);
    var pTop = proj(x, y + 14 * scale, z);
    q.push({
      z: (pBase.z + pTop.z) * 0.5 + 0.3,
      draw: function (ct) {
        ct.beginPath();
        ct.moveTo(pBase.x, pBase.y);
        ct.lineTo(pTop.x, pTop.y);
        ct.strokeStyle = "#8B6F52";
        ct.lineWidth = Math.max(1.8, 2.6 * pTop.s);
        ct.stroke();

        var rad = Math.max(4.5, 8.5 * scale * pTop.s);
        for (var a = 0; a < 5; a++) {
          var theta = (a / 5) * Math.PI * 2;
          ct.beginPath();
          ct.ellipse(
            pTop.x + Math.cos(theta) * rad * 0.45,
            pTop.y + Math.sin(theta) * rad * 0.28,
            rad * 0.62,
            rad * 0.28,
            theta,
            0,
            Math.PI * 2
          );
          ct.fillStyle = crownCol;
          ct.fill();
        }
        ct.beginPath();
        ct.arc(pTop.x, pTop.y, rad * 0.36, 0, Math.PI * 2);
        ct.fillStyle = "#5DD61E";
        ct.fill();
      }
    });
  }

  function drawHotspotMarkers(ctx, proj, spots, selectedId, hoveredId, t, lang) {
    var hits = [];
    for (var i = 0; i < spots.length; i++) {
      var hs = spots[i];
      var p = proj(hs.x, hs.y, hs.z);
      var isSel = hs.id === selectedId;
      var isHov = hs.id === hoveredId;
      var pulse = 1 + 0.22 * Math.sin(t * 3.2 + i * 1.1);
      var rad = (isSel ? 10 : (isHov ? 9 : 7.5)) * Math.min(1.2, Math.max(0.8, p.s * 0.9));

      if (hs.status === "red" || hs.status === "amber" || isSel) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad * (isSel ? 1.85 : 1.55 * pulse), 0, Math.PI * 2);
        ctx.strokeStyle = hs.color;
        ctx.globalAlpha = isSel ? 0.78 : 0.44;
        ctx.lineWidth = isSel ? 2.4 : 1.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
      ctx.fillStyle = hs.color;
      ctx.fill();
      ctx.lineWidth = isSel ? 2.5 : 1.6;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();

      var txt = (hs.label && hs.label[lang]) ? hs.label[lang] : hs.code;
      ctx.font = (isSel ? "800 " : "700 ") + "11px -apple-system, BlinkMacSystemFont, sans-serif";
      var tw = ctx.measureText(txt).width;
      var lx = p.x - tw * 0.5 - 7;
      var ly = p.y - rad - 23;
      ctx.fillStyle = isSel ? "#10441A" : "rgba(10, 25, 41, 0.88)";
      ctx.strokeStyle = isSel ? "#5DD61E" : hs.color;
      ctx.lineWidth = isSel ? 1.6 : 1.1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(lx, ly, tw + 14, 19, 5);
      else ctx.rect(lx, ly, tw + 14, 19);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F8FAFC";
      ctx.fillText(txt, lx + 7, ly + 13);

      hits.push({
        id: hs.id,
        x: p.x,
        y: p.y,
        sx: p.x,
        sy: p.y,
        r: Math.max(18, hs.r || 20),
        depth: p.z,
        label: txt,
        status: hs.status,
        color: hs.color
      });
    }
    return hits;
  }

  function resolveEnv(ctx, env) {
    var e = env || {};
    var canvas = ctx.canvas;
    var w = e.w || e.width || (canvas ? canvas.clientWidth || canvas.width : 860) || 860;
    var h = e.h || e.height || (canvas ? canvas.clientHeight || canvas.height : 520) || 520;
    var yaw = (e.yaw !== undefined) ? e.yaw : ((e.rotY !== undefined) ? e.rotY : -0.56);
    var pitch = (e.pitch !== undefined) ? e.pitch : ((e.rotX !== undefined) ? e.rotX : 0.48);
    var zoom = (e.zoom !== undefined) ? e.zoom : ((e.scale !== undefined) ? e.scale : 1.0);
    var t = (e.t !== undefined) ? e.t : ((e.time !== undefined) ? e.time : Date.now() * 0.001);
    var sceneIdx = Number((e.sceneIdx !== undefined) ? e.sceneIdx : ((e.scene !== undefined) ? e.scene : 0)) || 0;
    var lang = normLang(e.lang || (typeof document !== "undefined" ? document.documentElement.getAttribute("data-lang") : "zh"));
    return {
      w: w, h: h, yaw: yaw, pitch: pitch, zoom: zoom, t: t, sceneIdx: sceneIdx, lang: lang,
      selectedId: e.selectedId || e.activeId || e.hotspotId || null,
      hoveredId: e.hoveredId || e.hoverId || null
    };
  }

  function drawFarm(ctx, env) {
    var st = resolveEnv(ctx, env);
    var sel = st.selectedId || "plot-b1";
    var proj = makeProjector(st.w, st.h, st.yaw, st.pitch, st.zoom);
    paintBackdrop(ctx, st.w, st.h, proj, CONCEPT[st.lang]);

    var q = [];
    pushBox(q, proj, 0, -4, 0, 344, 8, 200, { top: "#1B354D", front: "#102438", side: "#152C42" }, "rgba(56,189,248,0.28)");

    var plots = [
      { id: "plot-a1", x: -48, y: 0, z: -50, w: 84, h: 12, d: 68, top: "#2E6F3E", front: "#21552F", side: "#194325", crown: "#42BA12" },
      { id: "plot-a2", x: 54, y: 0, z: -50, w: 84, h: 12, d: 68, top: "#7C3532", front: "#5E2422", side: "#4A1B19", crown: "#F59E0B" },
      { id: "plot-b1", x: -44, y: 0, z: 34, w: 88, h: 12, d: 70, top: "#8A6218", front: "#6D4C11", side: "#563B0C", crown: "#5DD61E" },
      { id: "plot-b2", x: 54, y: 0, z: 34, w: 84, h: 12, d: 70, top: "#2E6F3E", front: "#21552F", side: "#194325", crown: "#42BA12" },
      { id: "plot-c1", x: -120, y: 4, z: -10, w: 48, h: 18, d: 62, top: "#1E517A", front: "#163E5F", side: "#102F49", crown: "#42BA12" },
      { id: "plot-c2", x: -120, y: 4, z: 60, w: 48, h: 18, d: 60, top: "#7D5A1D", front: "#614515", side: "#4B350F", crown: "#A3E635" }
    ];

    var i;
    for (i = 0; i < plots.length; i++) {
      var pl = plots[i];
      var stroke = (pl.id === sel) ? "#5DD61E" : "rgba(125,211,252,0.45)";
      pushBox(q, proj, pl.x, pl.y + pl.h * 0.5, pl.z, pl.w, pl.h, pl.d, { top: pl.top, front: pl.front, side: pl.side }, stroke);
      if (st.sceneIdx === 0) {
        var offsets = [[-0.24, -0.22], [0.22, -0.18], [-0.18, 0.22], [0.24, 0.20]];
        for (var k = 0; k < offsets.length; k++) {
          if (pl.id === "plot-c1" && k === 2) continue;
          pushPalmTree(
            q, proj,
            pl.x + offsets[k][0] * pl.w,
            pl.y + pl.h,
            pl.z + offsets[k][1] * pl.d,
            0.85,
            (pl.id === "plot-a2" && k === 1) ? "#F59E0B" : pl.crown
          );
        }
      }
    }

    // Collection depot bay (east)
    pushBox(q, proj, 134, 8, 26, 52, 16, 66, { top: "#2C4D6D", front: "#1E3852", side: "#162A3E" }, "#38BDF8");
    pushBox(q, proj, 134, 22, 18, 38, 14, 38, { top: "#E2EEF8", front: "#94A3B8", side: "#64748B" }, "#38BDF8");
    pushCylinder(q, proj, 138, 16, 48, 8.5, 17, "#22D3EE", "#0B7A75", "#085E5A", "#7DD3FC");

    if (st.sceneIdx === 1) {
      var metrics = [
        { x: -48, z: -50, yBase: 12, rH: 36, sH: 26, rCol: "#42BA12" },
        { x: 54, z: -50, yBase: 12, rH: 24, sH: 20, rCol: "#EF4444" },
        { x: -44, z: 34, yBase: 12, rH: 48, sH: 28, rCol: "#F59E0B" },
        { x: 54, z: 34, yBase: 12, rH: 30, sH: 28, rCol: "#42BA12" },
        { x: -120, z: -10, yBase: 22, rH: 20, sH: 24, rCol: "#38BDF8" },
        { x: -120, z: 60, yBase: 22, rH: 22, sH: 11, rCol: "#F59E0B" }
      ];
      for (i = 0; i < metrics.length; i++) {
        var m = metrics[i];
        pushBox(q, proj, m.x - 9, m.yBase + m.rH * 0.5, m.z, 12, m.rH, 12, { top: m.rCol, front: m.rCol, side: "#78350F" }, "#FFFFFF");
        pushBox(q, proj, m.x + 9, m.yBase + m.sH * 0.5, m.z, 12, m.sH, 12, { top: "#38BDF8", front: "#0E8BE8", side: "#0959A3" }, "#FFFFFF");
      }
    }

    q.sort(function (a, b) { return a.z - b.z; });
    for (i = 0; i < q.length; i++) q[i].draw(ctx);

    if (st.sceneIdx === 0) {
      var wp = [
        [-48, 72, -50], [54, 74, -50], [54, 72, 34], [-44, 76, 34], [-120, 80, 60], [-120, 80, -10], [-48, 72, -50]
      ];
      ctx.save();
      ctx.beginPath();
      for (i = 0; i < wp.length; i++) {
        var pt = proj(wp[i][0], wp[i][1], wp[i][2]);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      var prog = ((st.t * 0.14) % 1) * (wp.length - 1);
      var seg = Math.floor(prog);
      var frac = prog - seg;
      var w0 = wp[seg], w1 = wp[Math.min(wp.length - 1, seg + 1)];
      var dx = w0[0] + (w1[0] - w0[0]) * frac;
      var dy = w0[1] + (w1[1] - w0[1]) * frac + Math.sin(st.t * 4) * 2.5;
      var dz = w0[2] + (w1[2] - w0[2]) * frac;
      var dp = proj(dx, dy, dz);
      var g0 = proj(dx - 15, 12, dz - 11);
      var g1 = proj(dx + 15, 12, dz + 11);

      ctx.beginPath();
      ctx.moveTo(dp.x, dp.y);
      ctx.lineTo(g0.x, g0.y);
      ctx.lineTo(g1.x, g1.y);
      ctx.closePath();
      ctx.fillStyle = "rgba(93, 214, 30, 0.18)";
      ctx.fill();

      var arm = 11.5 * Math.max(0.75, dp.s * 0.9);
      var arms = [[-1, -0.55], [1, -0.55], [-1, 0.55], [1, 0.55]];
      for (i = 0; i < 4; i++) {
        var rx = dp.x + arms[i][0] * arm;
        var ry = dp.y + arms[i][1] * arm;
        ctx.strokeStyle = "#E2EEF8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(dp.x, dp.y);
        ctx.lineTo(rx, ry);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(rx, ry, arm * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.28)";
        ctx.fill();
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(dp.x, dp.y, arm * 0.36, 0, Math.PI * 2);
      ctx.fillStyle = "#5DD61E";
      ctx.fill();
      ctx.restore();
    }

    var hits = drawHotspotMarkers(ctx, proj, FARM_SPOTS, sel, st.hoveredId, st.t, st.lang);
    if (env && typeof env === "object") {
      env.hitTargets = hits;
      env.projectedHotspots = hits;
    }
    return hits;
  }

  function drawCompliance(ctx, env) {
    var st = resolveEnv(ctx, env);
    var defaultId = (st.sceneIdx === 1) ? "pillar-hse" : "node-mill";
    var sel = st.selectedId || defaultId;
    var proj = makeProjector(st.w, st.h, st.yaw, st.pitch, st.zoom);
    paintBackdrop(ctx, st.w, st.h, proj, CONCEPT[st.lang]);

    var q = [];
    pushBox(q, proj, 0, -4, 0, 356, 8, 190, { top: "#1B354D", front: "#102438", side: "#152C42" }, "rgba(56,189,248,0.28)");

    if (st.sceneIdx === 0) {
      var bridges = [
        [-146, 16, -73, -14],
        [-73, -14, 0, 12],
        [0, 12, 73, -14],
        [73, -14, 146, 16]
      ];
      var i;
      for (i = 0; i < bridges.length; i++) {
        var br = bridges[i];
        var mx = (br[0] + br[2]) * 0.5;
        var mz = (br[1] + br[3]) * 0.5;
        pushBox(q, proj, mx, 8, mz, 70, 5, 15, { top: "#476A8B", front: "#2A4764", side: "#1F374F" }, "#38BDF8");
      }

      // Station 1: Plot
      pushBox(q, proj, -146, 6, 16, 48, 12, 48, { top: "#2E6F3E", front: "#21552F", side: "#194325" }, sel === "node-plot" ? "#5DD61E" : "#42BA12");
      pushPalmTree(q, proj, -154, 12, 8, 0.82, "#42BA12");
      pushPalmTree(q, proj, -138, 12, 22, 0.82, "#42BA12");

      // Station 2: Depot
      pushBox(q, proj, -73, 9, -14, 48, 18, 44, { top: "#9A6714", front: "#784F0F", side: "#5C3D0B" }, sel === "node-depot" ? "#5DD61E" : "#F59E0B");
      pushBox(q, proj, -73, 22, -18, 30, 11, 24, { top: "#E2EEF8", front: "#94A3B8", side: "#64748B" }, "#F59E0B");

      // Station 3: Mill
      pushBox(q, proj, 0, 12, 12, 56, 24, 48, { top: "#CBD5E1", front: "#64748B", side: "#475569" }, sel === "node-mill" ? "#5DD61E" : "#38BDF8");
      pushCylinder(q, proj, -12, 24, 6, 4.5, 17, "#7DD3FC", "#0E8BE8", "#0959A3", "#BAE6FD");
      pushCylinder(q, proj, 12, 24, 18, 5.5, 14, "#7DD3FC", "#0E8BE8", "#0959A3", "#BAE6FD");

      // Station 4: Tank Farm
      pushBox(q, proj, 73, 4, -14, 52, 8, 50, { top: "#165E5A", front: "#0E4643", side: "#093533" }, sel === "node-tank" ? "#5DD61E" : "#22D3EE");
      pushCylinder(q, proj, 60, 8, -22, 9, 21, "#E0F2FE", "#22D3EE", "#0B7A75", "#BAE6FD");
      pushCylinder(q, proj, 84, 8, -18, 9, 23, "#E0F2FE", "#22D3EE", "#0B7A75", "#BAE6FD");
      pushCylinder(q, proj, 72, 8, -2, 8.5, 19, "#E0F2FE", "#22D3EE", "#0B7A75", "#BAE6FD");

      // Station 5: Port
      pushBox(q, proj, 146, 6, 16, 48, 12, 50, { top: "#1E4B75", front: "#153655", side: "#0F273E" }, sel === "node-port" ? "#5DD61E" : "#38BDF8");
      pushBox(q, proj, 152, 18, 22, 30, 11, 14, { top: "#F8FAFC", front: "#334155", side: "#1E293B" }, "#5DD61E");
      pushBox(q, proj, 138, 21, 6, 9, 20, 9, { top: "#5DD61E", front: "#42BA12", side: "#1F7A0A" }, "#FFFFFF");

      q.sort(function (a, b) { return a.z - b.z; });
      for (i = 0; i < q.length; i++) q[i].draw(ctx);

      var chain = [[-146, 18, 16], [-73, 18, -14], [0, 18, 12], [73, 18, -14], [146, 18, 16]];
      ctx.save();
      for (i = 0; i < 3; i++) {
        var phase = ((st.t * 0.22 + i * 0.33) % 1) * (chain.length - 1);
        var idx = Math.floor(phase);
        var f = phase - idx;
        var a = chain[idx], b = chain[Math.min(chain.length - 1, idx + 1)];
        var sp = proj(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "#5DD61E";
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();

      var hits0 = drawHotspotMarkers(ctx, proj, COMP_S0_SPOTS, sel, st.hoveredId, st.t, st.lang);
      if (env && typeof env === "object") {
        env.hitTargets = hits0;
        env.projectedHotspots = hits0;
      }
      return hits0;
    }

    var pillars = [
      { id: "pillar-export", x: -110, z: -38, ready: 4, rev: 1, pen: 1 },
      { id: "pillar-quality", x: -30, z: -62, ready: 4, rev: 1, pen: 0 },
      { id: "pillar-hse", x: 58, z: -38, ready: 3, rev: 1, pen: 1 },
      { id: "pillar-env", x: -60, z: 52, ready: 3, rev: 2, pen: 0 },
      { id: "pillar-ops", x: 60, z: 52, ready: 4, rev: 0, pen: 1 }
    ];
    var j;
    for (j = 0; j < pillars.length; j++) {
      var pItem = pillars[j];
      var yCur = 0;
      var rH = pItem.ready * 7;
      pushBox(q, proj, pItem.x, yCur + rH * 0.5, pItem.z, 32, rH, 32, { top: "#72DA46", front: "#42BA12", side: "#2C8A0A" }, "#FFFFFF");
      yCur += rH;
      if (pItem.rev > 0) {
        var vH = pItem.rev * 7;
        pushBox(q, proj, pItem.x, yCur + vH * 0.5, pItem.z, 32, vH, 32, { top: "#42AEFA", front: "#0E8BE8", side: "#0959A3" }, "#FFFFFF");
        yCur += vH;
      }
      if (pItem.pen > 0) {
        var pH = pItem.pen * 7;
        pushBox(q, proj, pItem.x, yCur + pH * 0.5, pItem.z, 32, pH, 32, { top: "#F59E0B", front: "#D97706", side: "#9A5504" }, "#FFFFFF");
      }
    }
    q.sort(function (a, b) { return a.z - b.z; });
    for (j = 0; j < q.length; j++) q[j].draw(ctx);

    var hits1 = drawHotspotMarkers(ctx, proj, COMP_S1_SPOTS, sel, st.hoveredId, st.t, st.lang);
    if (env && typeof env === "object") {
      env.hitTargets = hits1;
      env.projectedHotspots = hits1;
    }
    return hits1;
  }

  function buildPickerBtns(spots, activeId, lang) {
    var out = "";
    for (var i = 0; i < spots.length; i++) {
      var s = spots[i];
      var sel = s.id === activeId;
      var lbl = (s.label && s.label[lang]) ? s.label[lang] : s.code;
      out += '<button type="button" class="' + (sel ? 'is-selected' : '') +
        '" data-hotspot-select="' + escHtml(s.id) + '" data-hotspot-id="' + escHtml(s.id) +
        '" style="cursor:pointer;font-family:inherit;font-size:0.7rem;font-weight:700;padding:3px 7px;border-radius:5px;border:1px solid ' +
        (sel ? '#5DD61E;background:rgba(66,186,18,0.26);color:#FFFFFF;' : 'rgba(110,185,255,0.28);background:rgba(15,36,56,0.72);color:#CBD5E1;') + '">' +
        escHtml(lbl) + '</button>';
    }
    return out;
  }

  function buildKvRows(rows) {
    var out = "";
    for (var i = 0; i < rows.length; i++) {
      out += '<div class="hud-kv-row"><span>' + escHtml(rows[i].k) +
        '</span><strong>' + escHtml(rows[i].v) + '</strong></div>';
    }
    return out;
  }

  function lookupFarmHud(lang, hotspotId) {
    var lg = normLang(lang);
    var id = hotspotId || "plot-b1";
    var item = FARM_HUDS[id] && (FARM_HUDS[id][lg] || FARM_HUDS[id].zh);
    if (!item) return null;
    var mt = HUD_META[lg] || HUD_META.zh;
    var leftHtml = '<div class="hud-sec-title"><span>' + escHtml(mt.farmLeftTitle) + '</span><span>' + escHtml(item.badge) + '</span></div>' +
      '<div class="hud-kpi-big"><strong>' + escHtml(item.bigNum) + '</strong><span>' + escHtml(item.title) + ' · ' + escHtml(item.bigSub) + '</span></div>' +
      '<div class="hud-kv-list">' + buildKvRows(item.rows || []) + '</div>' +
      '<div class="hud-sec-title" style="margin-top:4px;"><span>' + escHtml(mt.farmPicker) + '</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:5px;" data-hotspot-bar>' + buildPickerBtns(FARM_SPOTS, id, lg) + '</div>';
    var statsHtml = "";
    for (var j = 0; j < (item.stats || []).length; j++) {
      statsHtml += '<div class="hud-stat"><span class="hud-stat-lbl">' + escHtml(item.stats[j].lbl) + '</span>' +
        '<span class="hud-stat-val">' + escHtml(item.stats[j].val) + '</span></div>';
    }
    var acts = "";
    for (var i = 0; i < (item.actions || []).length; i++) {
      acts += '<div style="font-size:0.73rem;line-height:1.45;color:#DCE8F5;">• ' + escHtml(item.actions[i]) + '</div>';
    }
    var statusCls = item.badgeTone === "warn" ? "hud-status-warn" : "hud-status-ok";
    var rightHtml = '<div class="hud-sec-title"><span>' + escHtml(mt.farmRightTitle) + '</span><span>' + escHtml(CONCEPT[lg]) + '</span></div>' +
      '<div class="' + statusCls + '"><span>' + escHtml(item.title) + ' · ' + escHtml(item.badge) + '</span></div>' +
      '<div class="hud-kv-grid">' + statsHtml + '</div>' +
      '<div style="display:grid;gap:5px;padding-top:4px;">' + acts + '</div>';
    return { leftHtml: leftHtml, rightHtml: rightHtml, title: item.title, badge: item.badge, rows: item.rows };
  }

  function lookupCompHud(lang, sceneIdx, hotspotId) {
    var lg = normLang(lang);
    var sIdx = Number(sceneIdx) === 1 ? 1 : 0;
    var spots = sIdx === 1 ? COMP_S1_SPOTS : COMP_S0_SPOTS;
    var id = hotspotId || (sIdx === 1 ? "pillar-hse" : "node-mill");
    var item = COMP_HUDS[id] && (COMP_HUDS[id][lg] || COMP_HUDS[id].zh);
    if (!item) return null;
    var mt = HUD_META[lg] || HUD_META.zh;
    var leftHtml = '<div class="hud-sec-title"><span>' + escHtml(mt.compLeftTitle) + '</span><span>' + escHtml(item.badge) + '</span></div>' +
      '<div class="hud-kpi-big"><strong>' + escHtml(item.bigNum) + '</strong><span>' + escHtml(item.title) + ' · ' + escHtml(item.bigSub) + '</span></div>' +
      '<div class="hud-kv-list">' + buildKvRows(item.rows || []) + '</div>' +
      '<div class="hud-sec-title" style="margin-top:4px;"><span>' + escHtml(mt.compPicker) + '</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:5px;" data-hotspot-bar>' + buildPickerBtns(spots, id, lg) + '</div>';
    var chks = "";
    for (var i = 0; i < (item.checks || []).length; i++) {
      chks += '<div style="font-size:0.73rem;line-height:1.45;color:#DCE8F5;">• ' + escHtml(item.checks[i]) + '</div>';
    }
    var statusCls = item.badgeTone === "warn" ? "hud-status-warn" : "hud-status-ok";
    var rightHtml = '<div class="hud-sec-title"><span>' + escHtml(mt.compRightTitle) + '</span><span>' + escHtml(CONCEPT[lg]) + '</span></div>' +
      '<div class="' + statusCls + '"><span>' + escHtml(item.title) + ' · ' + escHtml(item.badge) + '</span></div>' +
      '<div style="display:grid;gap:5px;">' + chks + '</div>' +
      '<div style="margin-top:auto;padding:8px 10px;border-radius:7px;background:rgba(217,119,6,0.12);border:1px solid rgba(251,191,36,0.3);font-size:0.7rem;line-height:1.45;color:#FDE68A;"><strong>' +
      escHtml(mt.disclaimerTitle) + ': </strong>' + escHtml(mt.disclaimerText) + '</div>';
    return { leftHtml: leftHtml, rightHtml: rightHtml, title: item.title, badge: item.badge, rows: item.rows };
  }

  return {
    farm: {
      key: "farm",
      defaultHotspot: "plot-b1",
      camera: { yaw: -0.56, pitch: 0.48, zoom: 1.0 },
      i18n: FARM_I18N,
      hotspots: FARM_SPOTS,
      scenes: [
        { id: 0, camera: { yaw: -0.56, pitch: 0.48, zoom: 1.0 }, hotspots: FARM_SPOTS, draw: drawFarm },
        { id: 1, camera: { yaw: -0.56, pitch: 0.48, zoom: 1.0 }, hotspots: FARM_SPOTS, draw: drawFarm }
      ],
      getHotspots: function () { return FARM_SPOTS; },
      getHud: function (lang, sceneIdx, hotspotId) {
        return lookupFarmHud(lang, hotspotId);
      },
      draw: drawFarm,
      render: drawFarm
    },
    compliance: {
      key: "compliance",
      defaultHotspot: "node-mill",
      camera: { yaw: -0.44, pitch: 0.44, zoom: 1.0 },
      i18n: COMP_I18N,
      hotspots: COMP_S0_SPOTS,
      scenes: [
        { id: 0, camera: { yaw: -0.44, pitch: 0.44, zoom: 1.0 }, hotspots: COMP_S0_SPOTS, draw: drawCompliance },
        { id: 1, camera: { yaw: -0.44, pitch: 0.44, zoom: 1.0 }, hotspots: COMP_S1_SPOTS, draw: drawCompliance }
      ],
      getHotspots: function (sceneIdx) {
        return Number(sceneIdx) === 1 ? COMP_S1_SPOTS : COMP_S0_SPOTS;
      },
      getHud: function (lang, sceneIdx, hotspotId) {
        return lookupCompHud(lang, sceneIdx, hotspotId);
      },
      draw: drawCompliance,
      render: drawCompliance
    }
  };
})());

(function () {
  "use strict";

  var TWIN_I18N = {"engineering":{"zh":{"sectionAria":"AI 工程 3D 数字孪生与物料工期看板","eyebrow":"AI 工程 · 数字孪生","tabs":[{"badge":"模式一 · 碰撞与穿梁洞","title":"管线碰撞与穿墙穿梁预留洞核查（省返工钱）","subtitle":"开工前先把多层工业厂房与洁净车间的管廊碰撞、喷淋穿梁冲突与穿梁套管 B-14 在三维模型里逐一排查。拖动旋转、滚轮缩放，点击构件或红圈冲突点查看处置详情。","kpis":[["238→78","严重碰撞压降"],["84→0","喷淋穿梁清零"],["99 条","图纸疑问单"]]},{"badge":"模式二 · 受力传递点亮","title":"屋顶到桩基受力传递逐级点亮（查结构隐患）","subtitle":"从屋面板、次梁、主梁、框架柱到承台与地下深桩逐级点亮重力传力路径，把梁柱偏心或错位传力断点直接标红预警。点击任一结构层或断点查看复核记录。","kpis":[["6 级","板梁柱桩逐级点亮"],["0 漏检","传力断点标红"],["3D","可旋转可点击"]]},{"badge":"模式三 · 暗管与充水通电","title":"地下暗管透视与管网充水 / 电路通电演示（交工厂底座）","subtitle":"半透明楼板透视地下工艺暗管与消防环网，并模拟管道充水流动与配电柜 MCC-01 电路通电；未连通支路自动标红提醒，竣工埋深坐标留底交工厂运维。","kpis":[["1,149","电气回路连通"],["一键","充水与通电演示"],["透视","暗管坐标留底"]]},{"badge":"模式四 · 点构件看计算式","title":"点构件看双口径工程量与计算式出处（防虚报多付）","subtitle":"不同专业构件按色区分，点击任一框架梁、柱、基础或工艺管道，立即显示所在图号、精确计算式与“标准清单 vs 实际施工”双口径对比，揪出漏项与虚报。","kpis":[["双口径","清单与施工双算量"],["48 项","揪出清单漏项"],["136 行","与控制价高度吻合"]]}],"conceptBadge":"概念模型 · 模拟数据","hint":"拖动旋转 · 滚轮缩放 · 点击构件","fullscreen":"全屏查看","resetView":"重置","hudLeft":{"overviewTitle":"工程概览","overviewSub":"09:42 模拟","overview":[["核查口径","双口径对账"],["疑问清单","99 条可验"],["碰撞压降","238 → 78 处"],["电路连通","1,149 条"]],"selectedTitle":"当前选中构件详情","selectedBadge":"碰撞预警","selectedName":"二层管廊碰撞预警点 C-02","selectedRows":[["空间位置","B 轴 4–5 跨 · +6.40 m"],["核查内容","桥架与蒸汽支管净距 120 mm"],["处置建议","桥架上抬 250 mm 待确认"]],"weldTitle":"核查与整改追溯","weldRows":[["疑问编号","RFI-MEP-042"],["责任班组","机电二队 / 管道一队"],["现场核查","李工 · 质检员"],["独立复核","第三方监理复核 (模拟)"],["当前状态","施工前图纸阶段已拦截"]]},"hudRight":{"progTitle":"基准样本实测指标","progBadge":"BENCHMARK","progStat":"99 条","progDesc":"图纸疑问逐条带图号与截图（基准样本）","sparkPlan":"标准清单","sparkAct":"实际施工","alertsTitle":"关键疑点预警","alerts":[["warn","管线冲突 C-02：二层管廊桥架与蒸汽支管净距不足，待拍板"],["warn","穿梁套管 B-14：84 处喷淋穿梁冲突已清零复核，待签认"],["ok","双口径对账：已揪出 48 项清单漏项，136 行与控制价吻合"]],"ringTitle":"核查与移交成效","ringRef":"模拟参考","rings":[[67,"#0E8BE8","严重碰撞","净距压缩","238→78"],[100,"#42BA12","喷淋穿梁","冲突清零","84→0"],[95,"#1BB5F8","电气回路","上下级连通","1,149"]]},"note":"演示说明：本看板为概念模型 · 模拟数据，非某真实客户图纸，仅演示多层工业厂房与洁净车间的碰撞核查、传力点亮、暗管充水通电与双口径算量效果。实际合作仅处理客户授权的图纸与现场记录，绝不对外展示任何客户资料。","modeLabel":"🎛 切换 3D 演示模式","exitFullscreen":"退出全屏"},"en":{"sectionAria":"AI for Construction 3D Digital Twin \u0026 Schedule Board","eyebrow":"AI Construction · Digital Twin","tabs":[{"badge":"Mode 1 · Clashes \u0026 Sleeves","title":"Pipe Clash \u0026 Beam-Sleeve Opening Check (Cut Rework Cost)","subtitle":"Inspect multi-story industrial \u0026 cleanroom pipe-rack clashes, sprinkler-beam conflicts, and beam sleeves (B-14) in 3D before breaking ground. Orbit, zoom, and click any member or red clash ring.","kpis":[["238→78","Severe Clashes Cut"],["84→0","Sprinkler-Beam Clashes"],["99 Items","Drawing RFI Log"]]},{"badge":"Mode 2 · Load-Path Glow","title":"Roof-to-Pile Load Transfer Cascade (Spot Structural Risks)","subtitle":"Illuminates gravity load paths tier by tier from roof slab, secondary beams, main girders, and columns down to pile caps and deep piles—flagging eccentric break joints in red.","kpis":[["6 Tiers","Slab-to-Pile Cascade"],["0 Missed","Break Joints Flagged"],["3D","Interactive View"]]},{"badge":"Mode 3 · Concealed \u0026 Flow Sim","title":"Concealed Pipes X-Ray \u0026 Water-Fill / Power-On Sim (Ops Handover)","subtitle":"Semi-transparent slabs reveal buried process \u0026 firewater lines with live water-flow simulation and MCC-01 circuit energization; unlit disconnected branches glow red and coordinates archive for ops.","kpis":[["1,149","Circuits Linked"],["Live Sim","Water \u0026 Power Flow"],["X-Ray","Buried Coords Saved"]]},{"badge":"Mode 4 · Click-to-Formula","title":"Click Member for Dual-Basis Quantities \u0026 Formula Source (Prevent Overbilling)","subtitle":"Color-coded by trade: click any beam, column, foundation slab, or process pipe to see its drawing sheet, exact calculation formula, and Standard BOQ vs. Site Actual comparison.","kpis":[["Dual-Basis","BOQ \u0026 Site Quantities"],["48 Items","Missing BOQ Caught"],["136 Lines","Aligned w/ Control Sum"]]}],"conceptBadge":"Conceptual Model · Simulated Data","hint":"Drag to orbit · Scroll to zoom · Click element","fullscreen":"Fullscreen","resetView":"Reset","hudLeft":{"overviewTitle":"Project Overview","overviewSub":"09:42 Sim","overview":[["Audit Basis","Dual-Basis BOQ"],["RFI Log","99 Verifiable"],["Clashes Cut","238 → 78"],["Circuits","1,149 Linked"]],"selectedTitle":"Selected Element Detail","selectedBadge":"Clash Alert","selectedName":"Upper Pipe-Rack Clash C-02","selectedRows":[["Location","Grid B / Bay 4–5 · +6.40 m"],["Finding","Tray vs steam branch 120 mm"],["Action","Raise tray +250 mm (Pending)"]],"weldTitle":"Clash \u0026 Sleeve Audit Trail","weldRows":[["RFI ID","RFI-MEP-042"],["Trades","MEP Team 2 / Piping 1"],["Inspector","Eng. Arif · QA Lead"],["3rd-Party Check","Independent QA Witness (Sim)"],["Status","Caught before site rework"]]},"hudRight":{"progTitle":"Benchmark Sample Metrics","progBadge":"BENCHMARK","progStat":"99 Items","progDesc":"Drawing RFIs w/ sheet ID \u0026 screenshots (Benchmark)","sparkPlan":"Standard BOQ","sparkAct":"Site Actual","alertsTitle":"Key Issue Alerts","alerts":[["warn","Clash C-02: Cable tray vs steam branch clearance gap flagged"],["warn","Beam Sleeve B-14: 84 sprinkler-beam clashes cleared; sign-off queued"],["ok","Dual-Basis BOQ: 48 missing items caught; 136 lines match control sum"]],"ringTitle":"Benchmark Audit Metrics","ringRef":"Sim Reference","rings":[[67,"#0E8BE8","Severe Clashes","Count Cut","238→78"],[100,"#42BA12","Beam Clashes","Cleared Zero","84→0"],[95,"#1BB5F8","Power Circuits","Full Linked","1,149"]]},"note":"Demo note: Conceptual Model · Simulated Data—not real client drawings. Demonstrates 3D clash \u0026 sleeve checks, roof-to-pile load paths, concealed pipe/power flow simulation, and dual-basis member formula audits for multi-story industrial \u0026 cleanroom plants. Only authorized drawings are processed in live projects.","modeLabel":"🎛 Switch 3D Mode","exitFullscreen":"Exit Fullscreen"},"id":{"sectionAria":"Kembaran Digital 3D AI Konstruksi \u0026 Papan Jadwal","eyebrow":"AI Konstruksi · Kembaran Digital","tabs":[{"badge":"Mode 1 · Tabrakan \u0026 Lubang","title":"Cek Tabrakan Pipa \u0026 Lubang Balok Sebelum Cor (Hemat Bongkar)","subtitle":"Temukan tabrakan pipa rak, benturan sprinkler dengan balok, dan lubang selongsong B-14 pada model 3D pabrik bertingkat sebelum cor. Putar, zoom, dan klik komponen atau pin merah.","kpis":[["238→78","Tabrakan Berat Turun"],["84→0","Sprinkler-Balok Nol"],["99 Item","Daftar Tanya Gambar"]]},{"badge":"Mode 2 · Alur Gaya Struktur","title":"Alur Gaya Atap hingga Tiang Pancang Bertingkat (Cek Risiko Struktur)","subtitle":"Menyalakan jalur beban gravitasi bertahap dari pelat atap, balok anak, balok induk, dan kolom hingga poer dan tiang pancang—titik putus atau eksentrik ditandai merah.","kpis":[["6 Tingkat","Atap hingga Tiang"],["0 Terlewat","Titik Putus Merah"],["3D","Tampilan Interaktif"]]},{"badge":"Mode 3 · Pipa Tanam \u0026 Aliran","title":"Transparansi Pipa Tanam \u0026 Simulasi Aliran Air / Listrik (Serah Pabrik)","subtitle":"Pelat lantai semi-transparan menampakkan pipa proses \u0026 pemadam bawah tanah dengan simulasi pengisian air serta aliran daya MCC-01; cabang putus bertanda merah dan koordinat tersimpan.","kpis":[["1,149","Sirkuit Terhubung"],["Simulasi","Aliran Air \u0026 Daya"],["X-Ray","Koordinat Tersimpan"]]},{"badge":"Mode 4 · Rumus \u0026 Volume","title":"Klik Komponen untuk Rumus Hitung \u0026 Sumber Gambar (Cegah Kelebihan Tagih)","subtitle":"Dibedakan per warna disiplin: klik balok, kolom, fondasi, atau pipa proses untuk lihat nomor gambar, rumus pasti, serta perbandingan BOQ Standar vs. Realisasi Lapangan.","kpis":[["Dua Basis","Volume BOQ \u0026 Lapangan"],["48 Item","Item Kurang Ditemukan"],["136 Baris","Sesuai Harga Kontrol"]]}],"conceptBadge":"Model Konseptual · Data Simulasi","hint":"Geser putar · Gulir zoom · Klik komponen","fullscreen":"Layar Penuh","resetView":"Reset","hudLeft":{"overviewTitle":"Ringkasan Proyek","overviewSub":"09:42 Sim","overview":[["Basis Hitung","Dua Basis BOQ"],["Daftar Tanya","99 Terverifikasi"],["Tabrakan Turun","238 → 78"],["Sirkuit Daya","1,149 Terhubung"]],"selectedTitle":"Detail Komponen Terpilih","selectedBadge":"Tabrakan","selectedName":"Titik Peringatan Tabrakan C-02","selectedRows":[["Lokasi","As B / Bentang 4–5 · +6.40 m"],["Temuan","Rak kabel vs pipa uap 120 mm"],["Saran","Naikkan rak +250 mm (Tunggu)"]],"weldTitle":"Jejak Audit Tabrakan \u0026 Lubang","weldRows":[["Nomor RFI","RFI-MEP-042"],["Tim Kerja","Tim MEP 2 / Tim Pipa 1"],["Pemeriksa","Ir. Arif · QC Proyek"],["Verifikasi","Pengawas Independen (Sim)"],["Status","Tertangkap sebelum bongkar"]]},"hudRight":{"progTitle":"Metrik Sampel Tolok Ukur","progBadge":"BENCHMARK","progStat":"99 Item","progDesc":"Daftar tanya gambar dgn nomor lembar \u0026 bukti (Sampel)","sparkPlan":"BOQ Standar","sparkAct":"Realisasi Lapangan","alertsTitle":"Peringatan Temuan Utama","alerts":[["warn","Tabrakan C-02: Jarak rak kabel \u0026 pipa uap kurang; perlu keputusan"],["warn","Lubang Balok B-14: 84 benturan sprinkler-balok nol; siap paraf"],["ok","Audit Dua Basis: 48 item BOQ kurang ditemukan; 136 baris cocok"]],"ringTitle":"Metrik Tolok Ukur","ringRef":"Ref. Simulasi","rings":[[67,"#0E8BE8","Tabrakan Berat","Ditekan","238→78"],[100,"#42BA12","Sprinkler Balok","Nol Benturan","84→0"],[95,"#1BB5F8","Sirkuit Daya","Terhubung","1,149"]]},"note":"Catatan demo: Model Konseptual · Data Simulasi—bukan gambar klien nyata. Memperagakan cek tabrakan \u0026 lubang balok, alur beban atap-tiang, simulasi pipa tanam/listrik, serta audit rumus volume dua basis untuk pabrik bertingkat dan ruang bersih.","modeLabel":"🎛 Pilih Mode 3D","exitFullscreen":"Keluar Layar Penuh"}},"factory":{"zh":{"sectionAria":"智慧工厂 3D 数字孪生与来料排产看板","eyebrow":"智慧工厂 · 数字孪生","tabs":[{"badge":"演示一","title":"绿色能源与油脂加工园 · 3D 数字孪生","subtitle":"覆盖原料预处理车间、连续分离装置、19 座储罐区、5 MWp 屋顶光伏及装船码头。拖动旋转、滚轮缩放，点击任一储罐、车间或码头泊位查看实时模拟读数。","kpis":[["10","个厂区单元"],["19","座储罐"],["3D","可旋转可点击"]]},{"badge":"演示二","title":"连续精馏塔与设备异响监控模型","subtitle":"聚焦连续精馏分离塔层温控、进出料质量关联与泵机异响/振动/气体泄漏监测。点击塔层或进料泵查看异常复核与“越教越懂”标记状态。","kpis":[["08","精馏塔段"],["24","声振测点"],["3D","可旋转可点击"]]}],"conceptBadge":"概念模型 · 模拟数据","hint":"拖动旋转 · 滚轮缩放 · 点击厂区/储罐/设备","fullscreen":"全屏查看","resetView":"重置","hudLeft":{"overviewTitle":"厂区概览","overviewSub":"14:29 模拟","overview":[["园区面积","12 ha"],["光伏装机","5 MWp"],["储罐数量","19 座"],["运行状态","稳态模拟"]],"nirTitle":"近红外原料进厂快检","nirUnit":"单元：19 座储罐区 · 批次 #SIM-08","nirRows":[["水分趋势","1.45% (较上批 1.82% 回落)"],["酸价波动","2.9 mgKOH/g (建议预热 +4°C)"]],"balanceTitle":"质量平衡示意","balanceBadge":"MASS BALANCE","balanceRows":[["收货原料 (POME/UCO)","11,160 t"],["已加工处理量","7,420 t"],["主产成品与副产油","6,158 t"],["工艺损耗","890.4 t"],["原料库存","3,740 t"]]},"hudRight":{"chartTitle":"24 小时产量曲线","chartBadge":"24H OUTPUT","chartUnit":"t/d","chartVal":"323 t/d","solarTitle":"光伏与碳减排","solarBadge":"SOLAR · CO2","solarCards":[["当前功率","3.26 MW"],["今日发电","24.8 MWh"],["今日减排","19.3 t CO2e"]],"ringRef":"模拟运行参考","rings":[[97,"#22D3EE","负荷率","模拟运行参考"],[41,"#38BDF8","库存余量","模拟运行参考"],[90,"#42BA12","水回用比例","模拟运行参考"]],"alarmTitle":"异响 / 振动 / 气体报警","alarmMsg":"循环泵 P-204 振动 4.6 mm/s 偏高 · 请师傅复核（越教越懂）","teachBtn":"标记：此响声属正常工况"},"note":"演示说明：读数为模拟数据，工厂为概念模型，并非某个具体项目。实际使用时可导入厂区模型并按需接入现场仪器与扫描设备，AI 负责提醒，最终由生产与技术人员确认。","modeLabel":"🎛 切换 3D 演示模式","exitFullscreen":"退出全屏"},"en":{"sectionAria":"Smart Factory 3D Digital Twin \u0026 Feedstock Plan","eyebrow":"Smart Factory · Digital Twin","tabs":[{"badge":"Demo 1","title":"Green Energy \u0026 Lipid Processing Park · 3D Digital Twin","subtitle":"Covers pretreatment hall, continuous separation unit, 19 storage tanks, 5 MWp rooftop solar, and loading jetty. Orbit, zoom, and click any tank, building, or berth for simulated telemetry.","kpis":[["10","Plant Units"],["19","Storage Tanks"],["3D","Interactive View"]]},{"badge":"Demo 2","title":"Continuous Distillation Tower \u0026 Acoustic Anomaly Twin","subtitle":"Tracks tray temperatures, intake-to-output links, and pump sound/vibration/gas detectors. Click any column tray or pump to test the teach-back anomaly log.","kpis":[["08","Tower Trays"],["24","Vib/Sound Nodes"],["3D","Interactive View"]]}],"conceptBadge":"Conceptual Model · Simulated Data","hint":"Drag to orbit · Scroll to zoom · Click unit","fullscreen":"Fullscreen","resetView":"Reset","hudLeft":{"overviewTitle":"Campus Overview","overviewSub":"14:29 Sim","overview":[["Campus Area","12 ha"],["Rooftop PV","5 MWp"],["Tank Farm","19 Tanks"],["Status","Steady (Sim)"]],"nirTitle":"NIR Intake Quick Scan","nirUnit":"Unit: 19-Tank Farm · #SIM-08","nirRows":[["NIR Moisture","1.45% (down from 1.82%)"],["Acid Value","2.9 mgKOH/g (Preheat +4°C)"]],"balanceTitle":"Mass Balance Schematic","balanceBadge":"MASS BALANCE","balanceRows":[["Received Intake","11,160 t"],["Processed Volume","7,420 t"],["Main \u0026 Co-products","6,158 t"],["Process Loss","890.4 t"],["Feedstock Stock","3,740 t"]]},"hudRight":{"chartTitle":"24-Hour Output Curve","chartBadge":"24H OUTPUT","chartUnit":"t/d","chartVal":"323 t/d","solarTitle":"Solar \u0026 Carbon Reduction","solarBadge":"SOLAR · CO2","solarCards":[["Live Output","3.26 MW"],["Today Gen","24.8 MWh"],["CO2e Saved","19.3 t"]],"ringRef":"Simulated Reference","rings":[[97,"#22D3EE","Load Rate","Sim Reference"],[41,"#38BDF8","Tank Reserve","Sim Reference"],[90,"#42BA12","Water Reuse","Sim Reference"]],"alarmTitle":"Sound / Vibration / Gas Alerts","alarmMsg":"Pump P-204 vibration 4.6 mm/s · Review advised (Teach-back)","teachBtn":"Mark: Normal Operating Sound"},"note":"Demo note: All readings are simulated data and the plant is a conceptual model, not a specific real project. In live deployment, plant models can be imported and linked to field sensors and scanners as needed.","modeLabel":"🎛 Switch 3D Mode","exitFullscreen":"Exit Fullscreen"},"id":{"sectionAria":"Kembaran Digital 3D Pabrik Cerdas \u0026 Rencana Bahan Baku","eyebrow":"Pabrik Cerdas · Kembaran Digital","tabs":[{"badge":"Demo 1","title":"Kawasan Energi Hijau \u0026 Pengolahan Minyak · Kembaran Digital 3D","subtitle":"Mencakup unit pra-olah, pemisahan kontinu, 19 tangki simpan, PLTS atap 5 MWp, dan dermaga kapal. Geser putar, gulir zoom, dan klik tangki atau dermaga untuk melihat angka simulasi.","kpis":[["10","Unit Kawasan"],["19","Tangki Simpan"],["3D","Tampilan Interaktif"]]},{"badge":"Demo 2","title":"Menara Distilasi Kontinu \u0026 Pemantauan Bunyi Mesin","subtitle":"Memantau suhu tiap tingkat menara, kaitan mutu bahan-hasil, serta sensor suara, getaran, dan gas. Klik menara atau pompa untuk mencoba fitur makin dilatih makin paham.","kpis":[["08","Tingkat Menara"],["24","Sensor Getar/Bunyi"],["3D","Tampilan Interaktif"]]}],"conceptBadge":"Model Konseptual · Data Simulasi","hint":"Geser putar · Gulir zoom · Klik unit","fullscreen":"Layar Penuh","resetView":"Reset","hudLeft":{"overviewTitle":"Ringkasan Kawasan","overviewSub":"14:29 Sim","overview":[["Luas","12 ha"],["PLTS Atap","5 MWp"],["Tangki","19 Unit"],["Status","Stabil (Sim)"]],"nirTitle":"Pindai Cepat NIR Bahan Masuk","nirUnit":"Unit: Area 19 Tangki · #SIM-08","nirRows":[["Kadar Air NIR","1.45% (turun dari 1.82%)"],["Bilangan Asam","2.9 mgKOH/g (Saran +4°C)"]],"balanceTitle":"Skema Neraca Massa","balanceBadge":"MASS BALANCE","balanceRows":[["Bahan Masuk","11,160 t"],["Volume Terolah","7,420 t"],["Produk Utama \u0026 Samping","6,158 t"],["Susut Proses","890.4 t"],["Stok Bahan Kini","3,740 t"]]},"hudRight":{"chartTitle":"Kurva Produksi 24 Jam","chartBadge":"24H OUTPUT","chartUnit":"t/d","chartVal":"323 t/d","solarTitle":"PLTS \u0026 Penurunan Karbon","solarBadge":"SOLAR · CO2","solarCards":[["Daya Kini","3.26 MW"],["Hari Ini","24.8 MWh"],["Reduksi CO2e","19.3 t"]],"ringRef":"Referensi Simulasi","rings":[[97,"#22D3EE","Tingkat Beban","Ref. Simulasi"],[41,"#38BDF8","Sisa Stok","Ref. Simulasi"],[90,"#42BA12","Daur Ulang Air","Ref. Simulasi"]],"alarmTitle":"Alarm Bunyi / Getaran / Gas","alarmMsg":"Pompa P-204 getaran 4.6 mm/s · Perlu cek teknisi (Latih Suara)","teachBtn":"Tandai: Bunyi Ini Kondisi Normal"},"note":"Catatan demo: Angka adalah data simulasi dan pabrik ini model konseptual, bukan proyek tertentu. Saat diterapkan, model kawasan dapat diimpor dan dihubungkan ke instrumen serta pemindai lapangan.","modeLabel":"🎛 Pilih Mode 3D","exitFullscreen":"Keluar Layar Penuh"}}};
  var uidCounter = 0;

  /* Micro-helpers scoped with :where(...) so Thread A's main.css always holds top cascade priority. */
  function ensureHelperStyles() {
    if (document.getElementById("twin-core-helper-css")) return;
    var inPreview = !!document.getElementById("preview-canvas");
    var st = document.createElement("style");
    st.id = "twin-core-helper-css";
    var rules = [
      ":where(.section.twin-sec){padding:84px 0;}",
      ":where(.twin-mode-bar){margin-top:14px;padding:12px 14px;border-radius:12px;background:#F3F8FD;border:1px solid #D5E2EE;display:flex;flex-direction:column;gap:9px;}",
      ":where(.twin-mode-bar-label){font-size:0.78rem;font-weight:800;color:#1E3A5F;letter-spacing:0.02em;}",
      ":where(.twin-tabs.twin-tabs--bottom){margin-bottom:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;overflow:visible;}",
      ":where(.twin-tabs--bottom .twin-tab){padding:10px 13px;}",
      ":where(.twin-tabs--bottom .twin-tab-title){font-size:0.86rem;line-height:1.3;}",
      ":where(.hud-ring-val--compact){font-size:0.62rem;letter-spacing:-0.03em;}",
      ":where(.twin-zoom-bar){position:absolute;bottom:14px;right:272px;z-index:12;display:inline-flex;align-items:center;gap:5px;}",
      ":where(.twin-zoom-btn){min-width:30px;height:30px;padding:0 8px;border-radius:999px;border:1px solid rgba(110,185,255,0.34);background:rgba(11,25,40,0.84);backdrop-filter:blur(8px);color:#E8F3FC;font-family:inherit;font-size:0.84rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:border-color .16s ease,background-color .16s ease;}",
      ":where(.twin-zoom-btn:hover){border-color:#38BDF8;background:rgba(14,139,232,0.35);color:#FFFFFF;}",
      ":where(.twin-reset-btn){font-size:0.72rem;padding:0 10px;}",
      ":where(.twin-lang-switch){position:absolute;top:12px;right:272px;z-index:13;display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:999px;background:rgba(11,25,40,0.88);backdrop-filter:blur(8px);border:1px solid rgba(110,185,255,0.34);box-shadow:0 4px 14px rgba(0,0,0,0.28);}",
      ":where(.twin-lang-btn){appearance:none;border:none;background:transparent;color:#C4D4E4;font-family:inherit;font-size:0.72rem;font-weight:800;line-height:1;padding:5px 9px;border-radius:999px;cursor:pointer;white-space:nowrap;transition:background-color .16s ease,color .16s ease,box-shadow .16s ease;}",
      ":where(.twin-lang-btn:hover){color:#FFFFFF;background:rgba(14,139,232,0.28);}",
      ":where(.twin-lang-btn.is-active){background:linear-gradient(135deg,#2FA814 0%,#0E8BE8 100%);color:#FFFFFF;box-shadow:0 1px 6px rgba(14,139,232,0.4);}",
      ":where(.hud-live-sub){font-family:var(--font-mono,monospace);font-size:0.68rem;color:#5CE1E6;display:inline-flex;align-items:center;gap:5px;}",
      ":where(.hud-live-sub::before){content:'';width:6px;height:6px;border-radius:50%;background:#42BA12;box-shadow:0 0 6px #42BA12;}",
      ":where(.hud-chip){font-size:0.65rem;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(14,139,232,0.22);color:#7DD3FC;border:1px solid rgba(56,189,248,0.32);}",
      ":where(.hud-sel-name){font-size:0.78rem;font-weight:800;color:#8BE053;margin:5px 0 6px;line-height:1.35;}",
      ":where(.hud-alerts-stack){display:grid;gap:6px;margin-top:6px;}",
      ":where(.hud-solar-grid){grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;}",
      ":where(.hud-teach-btn){margin-top:6px;width:100%;padding:6px 8px;border-radius:6px;border:1px solid rgba(93,214,30,0.45);background:rgba(31,122,10,0.35);color:#DCFCE7;font-family:inherit;font-size:0.71rem;font-weight:700;cursor:pointer;transition:background-color .16s ease;}",
      ":where(.hud-teach-btn:hover){background:rgba(66,186,18,0.48);}",
      ":where(.hud-spark-svg){display:block;width:100%;height:auto;margin-top:6px;}",
      ":where(.forecast-leg-item){display:inline-flex;align-items:center;gap:7px;}",
      ":where(.leg-line){display:inline-block;width:18px;height:0;border-top:2.5px solid #0E8BE8;}",
      ":where(.leg-line--amber){border-top-style:dashed;border-top-color:#B4690E;}",
      ":where(.leg-line--red){border-top-style:dashed;border-top-color:#C93A32;}"
    ];
    if (!inPreview) {
      rules.push(
        "@media (min-width:901px){.twin-cockpit .twin-hint{left:calc(50% - 58px);max-width:calc(100% - 664px);}}",
        "@media (max-width:1180px){:where(.twin-zoom-bar){right:246px;}:where(.twin-lang-switch){right:246px;}}",
        "@media (max-width:1180px) and (min-width:901px){.twin-cockpit .twin-hint{left:calc(50% - 58px);max-width:calc(100% - 624px);}}",
        "@media (max-width:900px){:where(.twin-zoom-bar){right:10px;bottom:10px;}:where(.twin-cockpit:not(.is-fullscreen) .twin-zoom-bar){bottom:auto;top:218px;}:where(.twin-lang-switch){top:10px;right:10px;}.twin-cockpit .twin-hint{left:10px;transform:none;max-width:calc(100% - 128px);}}",
        "@media (max-width:640px){:where(.section.twin-sec){padding:38px 0;}:where(.twin-tabs.twin-tabs--bottom){grid-template-columns:1fr;}:where(.hud-solar-grid){grid-template-columns:repeat(3,minmax(0,1fr));}:where(.twin-lang-switch){top:8px;right:8px;padding:2px;gap:1px;}:where(.twin-lang-btn){padding:4px 7px;font-size:0.68rem;}.twin-cockpit .twin-hint{top:8px;left:8px;transform:none;max-width:calc(100% - 118px);}}"
      );
    } else {
      rules.push(
        "#preview-canvas:not(.preview-mobile) .twin-cockpit .twin-hint{left:calc(50% - 58px);max-width:calc(100% - 664px);}",
        "#preview-canvas.preview-mobile :where(.twin-zoom-bar){right:10px;top:218px;bottom:auto;}",
        "#preview-canvas.preview-mobile :where(.twin-lang-switch){top:8px;right:8px;padding:2px;gap:1px;}",
        "#preview-canvas.preview-mobile :where(.twin-lang-btn){padding:4px 7px;font-size:0.68rem;}",
        "#preview-canvas.preview-mobile .twin-cockpit .twin-hint{top:8px;left:8px;transform:none;max-width:calc(100% - 118px);}",
        "#preview-canvas.preview-mobile :where(.twin-hud-grid){grid-template-columns:1fr;}"
      );
    }
    st.textContent = rules.join("\n");
    document.head.appendChild(st);
  }

  /* Interactive 3D scene definitions and component telemetry (Simulated Data) */
  var DATA = {
    engineering: {
      scenes: [
        {
          yaw: -0.62, pitch: 0.56, zoom: 1.0, defaultPart: "clash",
          tabs: {
            zh: { title: "管线碰撞与穿墙穿梁预留洞核查（省返工钱）", sub: "开工前先把多层工业厂房与洁净车间的管廊碰撞、喷淋穿梁冲突与穿梁套管 B-14 在三维模型里逐一排查。拖动旋转、滚轮缩放，点击构件或红圈冲突点查看处置详情。", kpis: [["238→78", "严重碰撞压降"], ["84→0", "喷淋穿梁清零"], ["99 条", "图纸疑问单"]] },
            en: { title: "Pipe Clash & Beam-Sleeve Opening Check (Cut Rework Cost)", sub: "Inspect multi-story industrial & cleanroom pipe-rack clashes, sprinkler-beam conflicts, and beam sleeves (B-14) in 3D before breaking ground. Orbit, zoom, and click any member or red clash ring.", kpis: [["238→78", "Severe Clashes Cut"], ["84→0", "Sprinkler-Beam Clashes"], ["99 Items", "Drawing RFI Log"]] },
            id: { title: "Cek Tabrakan Pipa & Lubang Balok Sebelum Cor (Hemat Bongkar)", sub: "Temukan tabrakan pipa rak, benturan sprinkler dengan balok, dan lubang selongsong B-14 pada model 3D pabrik bertingkat sebelum cor. Putar, zoom, dan klik komponen atau pin merah.", kpis: [["238→78", "Tabrakan Berat Turun"], ["84→0", "Sprinkler-Balok Nol"], ["99 Item", "Daftar Tanya Gambar"]] }
          },
          parts: {
            clash: {
              anchor: [18, 42, 8], radius: 34,
              lbl: { zh: "管廊碰撞 C-02", en: "Clash Alert C-02", id: "Tabrakan C-02" },
              info: {
                zh: { badge: "碰撞预警", name: "二层管廊碰撞预警点 C-02", traceTitle: "核查与整改追溯", rows: [["空间位置", "B 轴 4–5 跨 · +6.40 m"], ["核查内容", "桥架与蒸汽支管净距 120 mm"], ["处置建议", "桥架上抬 250 mm 待确认"]], trace: [["疑问编号", "RFI-MEP-042"], ["责任班组", "机电二队 / 管道一队"], ["现场核查", "李工 · 质检员"], ["独立复核", "第三方监理复核 (模拟)"], ["当前状态", "施工前图纸阶段已拦截"]] },
                en: { badge: "Clash Alert", name: "Upper Pipe-Rack Clash C-02", traceTitle: "Clash & Sleeve Audit Trail", rows: [["Location", "Grid B / Bay 4–5 · +6.40 m"], ["Finding", "Tray vs steam branch 120 mm"], ["Action", "Raise tray +250 mm (Pending)"]], trace: [["RFI ID", "RFI-MEP-042"], ["Trades", "MEP Team 2 / Piping 1"], ["Inspector", "Eng. Arif · QA Lead"], ["3rd-Party Check", "Independent QA Witness (Sim)"], ["Status", "Caught before site rework"]] },
                id: { badge: "Tabrakan", name: "Titik Peringatan Tabrakan C-02", traceTitle: "Jejak Audit Tabrakan & Lubang", rows: [["Lokasi", "As B / Bentang 4–5 · +6.40 m"], ["Temuan", "Rak kabel vs pipa uap 120 mm"], ["Saran", "Naikkan rak +250 mm (Tunggu)"]], trace: [["Nomor RFI", "RFI-MEP-042"], ["Tim Kerja", "Tim MEP 2 / Tim Pipa 1"], ["Pemeriksa", "Ir. Arif · QC Proyek"], ["Verifikasi", "Pengawas Independen (Sim)"], ["Status", "Tertangkap sebelum bongkar"]] }
              }
            },
            sleeve: {
              anchor: [-26, 44, 18], radius: 34,
              lbl: { zh: "穿梁套管 B-14", en: "Beam Sleeve B-14", id: "Lubang Balok B-14" },
              info: {
                zh: { badge: "预留套管", name: "穿梁预留套管核查 B-14", traceTitle: "核查与整改追溯", rows: [["位置标高", "C 轴 2–3 跨 · +5.20 m"], ["核查结果", "84 处喷淋穿梁冲突清零"], ["套管规格", "DN150 刚性防水套管预留"]], trace: [["对应图号", "M-06 / S-11 留洞图"], ["核查班组", "管道一队 / 结构深化"], ["现场复核", "陈工 · 结构质检员"], ["独立复核", "第三方监理查验 (模拟)"], ["结论状态", "浇筑前一次留洞免打凿"]] },
                en: { badge: "Beam Sleeve", name: "Beam Sleeve Opening Check B-14", traceTitle: "Clash & Sleeve Audit Trail", rows: [["Elevation", "Grid C / Bay 2–3 · +5.20 m"], ["Check Result", "84 sprinkler-beam clashes cleared"], ["Sleeve Spec", "DN150 rigid waterproof sleeve"]], trace: [["Drawing Ref", "Sheets M-06 / S-11"], ["Trades", "Piping 1 / Structural Detailing"], ["Inspector", "Eng. Dewi · Structural QA"], ["3rd-Party Check", "Pre-pour QA Witness (Sim)"], ["Status", "Cast-in place; zero coring"]] },
                id: { badge: "Lubang Balok", name: "Cek Selongsong Balok B-14", traceTitle: "Jejak Audit Tabrakan & Lubang", rows: [["Elevasi", "As C / Bentang 2–3 · +5.20 m"], ["Hasil Cek", "84 benturan sprinkler-balok nol"], ["Spesifikasi", "Selongsong kedap air DN150"]], trace: [["Nomor Gambar", "Lembar M-06 / S-11"], ["Tim Kerja", "Tim Pipa 1 / Detail Struktur"], ["Pemeriksa", "Ir. Dewi · QC Struktur"], ["Verifikasi", "Pengawas Pra-Cor (Sim)"], ["Status", "Terpasang rapi tanpa bobok"]] }
              }
            },
            hall: {
              anchor: [-72, 46, -24], radius: 46,
              lbl: { zh: "多层工业厂房", en: "Multi-Story Hall", id: "Gedung Bertingkat" },
              info: {
                zh: { badge: "厂房与洁净间", name: "多层工业厂房与洁净车间（1–6 轴）", traceTitle: "核查与整改追溯", rows: [["结构形式", "两层工业框架 + 洁净区 +11.5 m"], ["碰撞压缩", "严重冲突由 238 降至 78 处"], ["疑问管理", "99 条图纸疑问逐条带图号"]], trace: [["抽检焊口", "W-STR-088 (全熔透)"], ["施焊焊工", "王伟 · #S-042"], ["现场核查", "陈工 · 钢构质检"], ["独立检测", "独立无损检测机构 (模拟)"], ["检验结论", "UT 超声波 · 合格"]] },
                en: { badge: "Plant & Cleanroom", name: "Multi-Story Industrial & Cleanroom Hall", traceTitle: "Clash & Sleeve Audit Trail", rows: [["Structure", "2-tier industrial & clean bay +11.5 m"], ["Clash Drop", "Severe clashes cut 238 → 78"], ["RFI Ledger", "99 drawing RFIs pinned to sheets"]], trace: [["Sample Weld", "W-STR-088 (Full pen.)"], ["Welder", "B. Santoso · #S-042"], ["Inspector", "Eng. Dewi · Steel QA"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "UT Ultrasonic · Passed"]] },
                id: { badge: "Pabrik & Ruang Bersih", name: "Gedung Industri & Ruang Bersih (As 1–6)", traceTitle: "Jejak Audit Tabrakan & Lubang", rows: [["Struktur", "2 tingkat & ruang bersih +11.5 m"], ["Penurunan", "Tabrakan berat turun 238 → 78"], ["Daftar Tanya", "99 item tanya gambar berlampir"]], trace: [["Sampel Las", "W-STR-088 (Penuh)"], ["Pengelas", "B. Santoso · #S-042"], ["Pemeriksa", "Ir. Dewi · QC Baja"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "UT Ultrasonik · Lulus"]] }
              }
            },
            rack: {
              anchor: [66, 36, -16], radius: 40,
              lbl: { zh: "二层工艺管廊", en: "Process Pipe Rack", id: "Rak Pipa" },
              info: {
                zh: { badge: "管廊系统", name: "双层工艺管廊与热力主干线", traceTitle: "核查与整改追溯", rows: [["管线组成", "水 / 蒸汽 / 物料 6 条线"], ["今日进展", "28/36 段已吊装 · 待测 28 口"], ["协调提示", "配套调节阀预警 +4 天"]], trace: [["主焊口", "W-PIP-042 (DN200)"], ["施焊焊工", "张强 · #W-118"], ["现场检测人", "李工 · 质检员"], ["第三方检测", "独立无损检测机构 (模拟)"], ["检验结论", "RT + PT 合格"]] },
                en: { badge: "Pipe Rack", name: "Two-Tier Process Pipe Rack", traceTitle: "Clash & Sleeve Audit Trail", rows: [["Lines", "Water, steam, feed (6 lines)"], ["Progress", "28/36 spools erected · 28 NDT queued"], ["Notice", "Control valves +4d risk listed"]], trace: [["Main Weld", "W-PIP-042 (DN200)"], ["Welder", "R. Pratama · #W-118"], ["Inspector", "Eng. Arif · QA Lead"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "RT + PT Passed"]] },
                id: { badge: "Rak Pipa", name: "Rak Pipa Proses Dua Tingkat", traceTitle: "Jejak Audit Tabrakan & Lubang", rows: [["Jalur", "Air, uap, bahan (6 jalur)"], ["Progres", "28/36 segmen terpasang · 28 NDT"], ["Catatan", "Katup kontrol berisiko +4 hari"]], trace: [["Las Utama", "W-PIP-042 (DN200)"], ["Pengelas", "R. Pratama · #W-118"], ["Pemeriksa", "Ir. Arif · QC Proyek"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "RT + PT Lulus"]] }
              }
            },
            solar: {
              anchor: [-72, 74, -24], radius: 36,
              lbl: { zh: "屋顶光伏预留区", en: "Rooftop PV Bay", id: "PLTS Atap" },
              info: {
                zh: { badge: "屋顶光伏", name: "厂房屋顶光伏支架预留区", traceTitle: "核查与整改追溯", rows: [["装机预留", "南坡 1.8 MWp 荷载与桥架"], ["核查要点", "夹具避让采光带与接地网"], ["移交价值", "接线路径直通生产期孪生"]], trace: [["防雷焊点", "W-GND-015 (镀锌扁钢)"], ["施焊焊工", "刘涛 · #E-073"], ["现场检测人", "李工 · 电气质检"], ["第三方检测", "接地电阻检测 (模拟)"], ["检验结论", "实测 0.8 Ohm · 合格"]] },
                en: { badge: "Rooftop PV", name: "Plant Roof PV Mount Corridor", traceTitle: "Clash & Sleeve Audit Trail", rows: [["Reserved", "1.8 MWp roof load & DC tray"], ["Review", "Skylight & earthing clearance OK"], ["Handover", "Routing goes straight to ops twin"]], trace: [["Ground Weld", "W-GND-015 (Earthing)"], ["Welder", "T. Wijaya · #E-073"], ["Inspector", "Eng. Arif · Elec QA"], ["3rd-Party Test", "Earth Resistance (Sim)"], ["Result", "0.8 Ohm · Passed"]] },
                id: { badge: "PLTS Atap", name: "Area Dudukan PLTS Atap", traceTitle: "Jejak Audit Tabrakan & Lubang", rows: [["Cadangan", "Beban 1.8 MWp & jalur kabel DC"], ["Tinjauan", "Aman dari atap terang & petir"], ["Serah Terima", "Jalur masuk ke kembaran operasi"]], trace: [["Las Tanah", "W-GND-015 (Pentanahan)"], ["Pengelas", "T. Wijaya · #E-073"], ["Pemeriksa", "Ir. Arif · QC Listrik"], ["Lembaga Uji", "Uji Tahanan Tanah (Sim)"], ["Hasil Uji", "0.8 Ohm · Lulus"]] }
              }
            }
          }
        },
        {
          yaw: -0.58, pitch: 0.36, zoom: 0.94, defaultPart: "breakJoint",
          tabs: {
            zh: { title: "屋顶到桩基受力传递逐级点亮（查结构隐患）", sub: "从屋面板、次梁、主梁、框架柱到承台与地下深桩逐级点亮重力传力路径，把梁柱偏心或错位传力断点直接标红预警。点击任一结构层或断点查看复核记录。", kpis: [["6 级", "板梁柱桩逐级点亮"], ["0 漏检", "传力断点标红"], ["3D", "可旋转可点击"]] },
            en: { title: "Roof-to-Pile Load Transfer Cascade (Spot Structural Risks)", sub: "Illuminates gravity load paths tier by tier from roof slab, secondary beams, main girders, and columns down to pile caps and deep piles—flagging eccentric break joints in red.", kpis: [["6 Tiers", "Slab-to-Pile Cascade"], ["0 Missed", "Break Joints Flagged"], ["3D", "Interactive View"]] },
            id: { title: "Alur Gaya Atap hingga Tiang Pancang Bertingkat (Cek Risiko Struktur)", sub: "Menyalakan jalur beban gravitasi bertahap dari pelat atap, balok anak, balok induk, dan kolom hingga poer dan tiang pancang—titik putus atau eksentrik ditandai merah.", kpis: [["6 Tingkat", "Atap hingga Tiang"], ["0 Terlewat", "Titik Putus Merah"], ["3D", "Tampilan Interaktif"]] }
          },
          parts: {
            breakJoint: {
              anchor: [72, 46, 34], radius: 36,
              lbl: { zh: "传力断点 J-08", en: "Break Joint J-08", id: "Titik Putus J-08" },
              info: {
                zh: { badge: "传力断点标红", name: "边跨梁柱偏心传力断点 J-08", traceTitle: "传力路径与复核追溯", rows: [["结构层级", "第 4→3 级 · 主梁交边柱节点"], ["隐患识别", "梁轴线与柱芯偏心 180 mm"], ["处置建议", "对齐轴线或增设钢牛腿加强"]], trace: [["对应图号", "结构施工图 S-07 / G 轴"], ["传力链路", "屋面板 → 次梁 → 主梁 [中断]"], ["结构复核", "陈工 · 结构主审"], ["独立校对", "第三方结构验算 (模拟)"], ["当前状态", "已标红锁定 · 禁止直接配筋"]] },
                en: { badge: "Load Break Red", name: "Eccentric Beam-Column Joint J-08", traceTitle: "Load-Path Audit Trail", rows: [["Tier Link", "Tier 4→3 · Girder to Edge Col"], ["Risk Found", "180 mm axis offset at node"], ["Action", "Re-center axis or add corbel"]], trace: [["Drawing Ref", "Sheet S-07 / Grid G"], ["Load Chain", "Slab → Sec. → Girder [BREAK]"], ["Reviewer", "Eng. Dewi · Structural Lead"], ["3rd-Party Check", "Independent Calc Audit (Sim)"], ["Status", "Flagged red before rebar cut"]] },
                id: { badge: "Titik Putus Merah", name: "Sambungan Eksentrik Balok-Kolom J-08", traceTitle: "Jejak Audit Jalur Beban", rows: [["Tingkat", "Tk 4→3 · Balok Induk ke Kolom"], ["Temuan", "Pergeseran sumbu 180 mm"], ["Saran", "Luruskan as atau tambah korbel"]], trace: [["Nomor Gambar", "Lembar S-07 / As G"], ["Rantai Gaya", "Atap → Anak → Induk [PUTUS]"], ["Pemeriksa", "Ir. Dewi · Struktur Utama"], ["Verifikasi", "Audit Struktur Independen (Sim)"], ["Status", "Ditandai merah sebelum besi"]] }
              }
            },
            roofSlab: {
              anchor: [-42, 62, -22], radius: 38,
              lbl: { zh: "屋面板 (第6级)", en: "Roof Slab (T6)", id: "Pelat Atap (T6)" },
              info: {
                zh: { badge: "第 6 级起算", name: "屋面结构板与设备荷载区", traceTitle: "传力路径与复核追溯", rows: [["结构层级", "第 6 级 · 恒载 + 屋面活载"], ["导荷方向", "均布传递至次梁翼缘"], ["板厚核对", "140 mm · 跨中无悬空漏支"]], trace: [["对应图号", "结构图 S-12 屋面配筋"], ["下传目标", "第 5 级次梁网格"], ["复核人员", "陈工 · 结构主审"], ["复核手段", "6 级逐层点亮核验"], ["状态结论", "导荷连续 · 正常"]] },
                en: { badge: "Tier 6 Origin", name: "Roof Deck Slab & Equipment Load", traceTitle: "Load-Path Audit Trail", rows: [["Load Tier", "Tier 6 · Dead + Roof Live Load"], ["Distribution", "Spans cleanly to sec. beams"], ["Slab Check", "140 mm deck · Zero floating edge"]], trace: [["Drawing Ref", "Sheet S-12 Roof Framing"], ["Next Tier", "Tier 5 Secondary Beams"], ["Reviewer", "Eng. Dewi · Structural Lead"], ["Method", "6-tier visual path trace"], ["Status", "Continuous · Passed"]] },
                id: { badge: "Tingkat 6 Awal", name: "Pelat Atap & Beban Peralatan", traceTitle: "Jejak Audit Jalur Beban", rows: [["Tingkat Beban", "Tk 6 · Beban Mati & Hidup Atap"], ["Penyaluran", "Tersalur rata ke balok anak"], ["Cek Pelat", "Tebal 140 mm · Tanpa sisi gantung"]], trace: [["Nomor Gambar", "Lembar S-12 Rangka Atap"], ["Tingkat Bawah", "Tingkat 5 Balok Anak"], ["Pemeriksa", "Ir. Dewi · Struktur Utama"], ["Metode", "Penelusuran 6 tingkat bertahap"], ["Status", "Menerus · Lolos"]] }
              }
            },
            mainBeam: {
              anchor: [-36, 46, 34], radius: 36,
              lbl: { zh: "主框架梁 (第4级)", en: "Main Girder (T4)", id: "Balok Induk (T4)" },
              info: {
                zh: { badge: "第 4 级主梁", name: "多层厂房主框架梁 KL-204", traceTitle: "传力路径与复核追溯", rows: [["结构层级", "第 4 级 · 承接次梁集中力"], ["断面尺寸", "350 × 700 mm · 跨度 7.2 m"], ["连通核查", "左端刚接达标 / 右端待纠偏"]], trace: [["对应图号", "结构图 S-08 梁平法"], ["下传目标", "第 3 级框架柱网"], ["复核人员", "陈工 · 结构主审"], ["检验要点", "主次梁交接加腋筋齐全"], ["状态结论", "左跨连续 · 右端预警 J-08"]] },
                en: { badge: "Tier 4 Girder", name: "Main Frame Girder KL-204", traceTitle: "Load-Path Audit Trail", rows: [["Load Tier", "Tier 4 · Carries sec. reactions"], ["Section", "350 × 700 mm · 7.2 m span"], ["Continuity", "Left joint OK / Right flagged"]], trace: [["Drawing Ref", "Sheet S-08 Beam Schedule"], ["Next Tier", "Tier 3 Column Grid"], ["Reviewer", "Eng. Dewi · Structural Lead"], ["Check Point", "Hanger & shear bars verified"], ["Status", "Left OK · Right break J-08"]] },
                id: { badge: "Tingkat 4 Induk", name: "Balok Induk Utama KL-204", traceTitle: "Jejak Audit Jalur Beban", rows: [["Tingkat Beban", "Tk 4 · Menerima reaksi balok anak"], ["Dimensi", "350 × 700 mm · Bentang 7.2 m"], ["Ketersambungan", "Kiri kokoh / Kanan ditandai"]], trace: [["Nomor Gambar", "Lembar S-08 Daftar Balok"], ["Tingkat Bawah", "Tingkat 3 Kolom Utama"], ["Pemeriksa", "Ir. Dewi · Struktur Utama"], ["Fokus Cek", "Tulangan geser & tumpuan cek"], ["Status", "Kiri aman · Kanan putus J-08"]] }
              }
            },
            colGrid: {
              anchor: [-72, 24, 34], radius: 36,
              lbl: { zh: "框架柱网 (第3级)", en: "Column Grid (T3)", id: "Kolom Grid (T3)" },
              info: {
                zh: { badge: "第 3 级竖向柱", name: "主体钢筋混凝土框架柱 KZ-12", traceTitle: "传力路径与复核追溯", rows: [["结构层级", "第 3 级 · 双层通高竖向传力"], ["截面配筋", "600 × 600 mm · C40 混凝土"], ["偏心检查", "上下柱芯对齐误差 0 mm"]], trace: [["对应图号", "结构图 S-04 柱配筋"], ["下传目标", "第 2 级基础承台"], ["现场复核", "周工 · 土建监理"], ["轴压比核对", "处于安全设计余量内"], ["状态结论", "竖向传力通畅"]] },
                en: { badge: "Tier 3 Column", name: "Main RC Frame Column KZ-12", traceTitle: "Load-Path Audit Trail", rows: [["Load Tier", "Tier 3 · Full-height axial path"], ["Section", "600 × 600 mm · C40 Concrete"], ["Alignment", "0 mm upper-to-lower core offset"]], trace: [["Drawing Ref", "Sheet S-04 Column Schedule"], ["Next Tier", "Tier 2 Pile Caps"], ["Inspector", "Eng. Hadi · Civil Supervisor"], ["Axial Check", "Within safe capacity envelope"], ["Status", "Vertical load path clear"]] },
                id: { badge: "Tingkat 3 Kolom", name: "Kolom Utama Beton KZ-12", traceTitle: "Jejak Audit Jalur Beban", rows: [["Tingkat Beban", "Tk 3 · Jalur aksial dua lantai"], ["Dimensi", "600 × 600 mm · Beton C40"], ["Kelurusan", "Deviasi sumbu atas-bawah 0 mm"]], trace: [["Nomor Gambar", "Lembar S-04 Daftar Kolom"], ["Tingkat Bawah", "Tingkat 2 Poer Fondasi"], ["Pemeriksa", "Ir. Hadi · Pengawas Sipil"], ["Cek Aksial", "Dalam batas aman rancangan"], ["Status", "Jalur vertikal lancar"]] }
              }
            },
            pileCap: {
              anchor: [0, -18, -34], radius: 40,
              lbl: { zh: "承台深桩 (第1-2级)", en: "Caps & Piles (T1-2)", id: "Poer & Tiang (T1-2)" },
              info: {
                zh: { badge: "第 1–2 级基础", name: "承台 JC-03 与地下预制深桩", traceTitle: "传力路径与复核追溯", rows: [["结构层级", "第 2 级承台 → 第 1 级深桩"], ["埋深标高", "承台底 -1.80 m / 桩端 -24 m"], ["核查价值", "地上柱力直达持力层无漏桩"]], trace: [["对应图号", "基础图 S-02 桩位平面"], ["桩身记录", "低应变检测全数 I 类桩"], ["现场核查", "周工 · 地基验收"], ["独立复核", "桩基静载试验档案 (模拟)"], ["状态结论", "终级接地传力闭环"]] },
                en: { badge: "Tier 1–2 Base", name: "Pile Cap JC-03 & Deep Driven Piles", traceTitle: "Load-Path Audit Trail", rows: [["Load Tier", "Tier 2 Cap → Tier 1 Deep Piles"], ["Depth", "Cap soffit -1.80 m / Tip -24 m"], ["Assurance", "Zero missing pile under col base"]], trace: [["Drawing Ref", "Sheet S-02 Pile Foundation"], ["Pile Test", "All piles Class I integrity"], ["Inspector", "Eng. Hadi · Geotech QA"], ["3rd-Party Test", "Static Load Record (Sim)"], ["Status", "Load grounded safely"]] },
                id: { badge: "Tingkat 1–2 Dasar", name: "Poer JC-03 & Tiang Pancang Dalam", traceTitle: "Jejak Audit Jalur Beban", rows: [["Tingkat Beban", "Tk 2 Poer → Tk 1 Tiang Pancang"], ["Kedalaman", "Dasar poer -1.80 m / Ujung -24 m"], ["Jaminan", "Semua kolom tertumpu penuh"]], trace: [["Nomor Gambar", "Lembar S-02 Peta Tiang"], ["Uji Tiang", "Integritas seluruh tiang Kelas I"], ["Pemeriksa", "Ir. Hadi · Pengawas Fondasi"], ["Verifikasi", "Catatan Uji Beban Statis (Sim)"], ["Status", "Beban tersalur ke tanah keras"]] }
              }
            }
          }
        },
        {
          yaw: -0.46, pitch: 0.60, zoom: 1.02, defaultPart: "pipeU07",
          tabs: {
            zh: { title: "地下暗管透视与管网充水 / 电路通电演示（交工厂底座）", sub: "半透明楼板透视地下工艺暗管与消防环网，并模拟管道充水流动与配电柜 MCC-01 电路通电；未连通支路自动标红提醒，竣工埋深坐标留底交工厂运维。", kpis: [["1,149", "电气回路连通"], ["一键", "充水与通电演示"], ["透视", "暗管坐标留底"]] },
            en: { title: "Concealed Pipes X-Ray & Water-Fill / Power-On Sim (Ops Handover)", sub: "Semi-transparent slabs reveal buried process & firewater lines with live water-flow simulation and MCC-01 circuit energization; unlit disconnected branches glow red and coordinates archive for ops.", kpis: [["1,149", "Circuits Linked"], ["Live Sim", "Water & Power Flow"], ["X-Ray", "Buried Coords Saved"]] },
            id: { title: "Transparansi Pipa Tanam & Simulasi Aliran Air / Listrik (Serah Pabrik)", sub: "Pelat lantai semi-transparan menampakkan pipa proses & pemadam bawah tanah dengan simulasi pengisian air serta aliran daya MCC-01; cabang putus bertanda merah dan koordinat tersimpan.", kpis: [["1,149", "Sirkuit Terhubung"], ["Simulasi", "Aliran Air & Daya"], ["X-Ray", "Koordinat Tersimpan"]] }
          },
          parts: {
            pipeU07: {
              anchor: [-22, -16, 26], radius: 40,
              lbl: { zh: "暗管充水 U-07", en: "Water Pipe U-07", id: "Pipa Air U-07" },
              info: {
                zh: { badge: "充水流动演示", name: "地下工艺暗管 U-07（充水坐标留底）", traceTitle: "暗管坐标与回路核验", rows: [["埋深坐标", "-2.10 m · X:142.8 / Y:88.4"], ["充水演示", "蓝色流态推进 · 零盲段堵塞"], ["移交价值", "多年后检修精准定位不盲挖"]], trace: [["隐蔽焊口", "W-UG-007 ~ W-UG-012"], ["施焊焊工", "张强 · #W-118"], ["现场核查", "李工 · 隐蔽验收"], ["第三方检测", "独立无损检测机构 (模拟)"], ["检验结论", "全数 RT + 1.8 MPa 合格"]] },
                en: { badge: "Water-Fill Sim", name: "Underground Process Pipe U-07", traceTitle: "Buried Pipe & Circuit Audit", rows: [["Depth & Grid", "-2.10 m · X:142.8 / Y:88.4"], ["Flow Sim", "Cyan water flow live · Zero blockage"], ["Handover", "Exact route stays visible years later"]], trace: [["Buried Welds", "W-UG-007 to W-UG-012"], ["Welder", "R. Pratama · #W-118"], ["Inspector", "Eng. Arif · Concealed QA"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "Full RT + 1.8 MPa Passed"]] },
                id: { badge: "Simulasi Aliran", name: "Pipa Proses Bawah Tanah U-07", traceTitle: "Audit Pipa Tanam & Sirkuit", rows: [["Kedalaman", "-2.10 m · X:142.8 / Y:88.4"], ["Aliran Air", "Aliran biru aktif · Tanpa sumbat"], ["Manfaat", "Perbaikan tepat tanpa gali acak"]], trace: [["Las Tanam", "W-UG-007 s/d W-UG-012"], ["Pengelas", "R. Pratama · #W-118"], ["Pemeriksa", "Ir. Arif · Inspeksi"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "RT Penuh + 1.8 MPa Lulus"]] }
              }
            },
            fireU03: {
              anchor: [36, -14, -18], radius: 40,
              lbl: { zh: "消防环网 U-03", en: "Fire Main U-03", id: "Pemadam U-03" },
              info: {
                zh: { badge: "消防环网充水", name: "地下消防环网主干线 U-03", traceTitle: "暗管坐标与回路核验", rows: [["埋深标高", "-1.85 m · 主厂房北侧环路"], ["试压留痕", "充水稳压 2 小时零压降"], ["档案状态", "绑定竣工照片移交工厂底座"]], trace: [["环网焊口", "W-FIR-021 (补口留照)"], ["施焊焊工", "赵磊 · #W-205"], ["现场核查", "周工 · 监理工程师"], ["第三方查验", "消防管网水压查验 (模拟)"], ["检验结论", "1.6 MPa 试压 · 合格"]] },
                en: { badge: "Fire Loop Sim", name: "Underground Firewater Loop U-03", traceTitle: "Buried Pipe & Circuit Audit", rows: [["Depth", "-1.85 m · North plant loop"], ["Test Log", "2-hr hold zero pressure drop"], ["Archive", "Geo-photos linked for ops twin"]], trace: [["Loop Weld", "W-FIR-021 (Patch photo)"], ["Welder", "H. Kusuma · #W-205"], ["Inspector", "Eng. Hadi · Supervisor"], ["3rd-Party Test", "Fire Hydrotest Witness (Sim)"], ["Result", "1.6 MPa hold · Passed"]] },
                id: { badge: "Jalur Pemadam", name: "Pipa Pemadam Bawah Tanah U-03", traceTitle: "Audit Pipa Tanam & Sirkuit", rows: [["Kedalaman", "-1.85 m · Lingkar utara"], ["Uji Tekan", "Tahan 2 jam tanpa turun"], ["Arsip", "Foto terlampir siap serah pabrik"]], trace: [["Las Induk", "W-FIR-021 (Foto sambung)"], ["Pengelas", "H. Kusuma · #W-205"], ["Pemeriksa", "Ir. Hadi · Pengawas"], ["Lembaga Uji", "Uji Tekan Pemadam (Sim)"], ["Hasil Uji", "Tahan 1.6 MPa · Lulus"]] }
              }
            },
            mcc01: {
              anchor: [58, 22, 32], radius: 38,
              lbl: { zh: "配电柜 MCC-01", en: "Switchgear MCC-01", id: "Panel MCC-01" },
              info: {
                zh: { badge: "电路通电演示", name: "低压配电柜 MCC-01 与桥架回路", traceTitle: "暗管坐标与回路核验", rows: [["回路连通", "1,149 条上下级电路连通校验"], ["电流指示", "黄色电脉冲沿母线实时送电"], ["孤立拦截", "发现 1 条断路支路 F-19 标红"]], trace: [["对应图号", "电气系统图 E-04 / MCC-01"], ["施焊接地", "刘涛 · #E-073"], ["现场核查", "李工 · 电气质检"], ["独立复核", "绝缘与通电联调测试 (模拟)"], ["移交状态", "端子号写入工厂数字底座"]] },
                en: { badge: "Power-On Sim", name: "Switchgear MCC-01 & Busway Grid", traceTitle: "Buried Pipe & Circuit Audit", rows: [["Continuity", "1,149 circuits linked end-to-end"], ["Live Pulse", "Yellow current pulses flow on bus"], ["Fault Catch", "1 unlit branch F-19 flagged red"]], trace: [["Drawing Ref", "Sheet E-04 / MCC-01 Riser"], ["Earthing", "T. Wijaya · #E-073"], ["Inspector", "Eng. Arif · Elec QA"], ["3rd-Party Test", "Insulation & Loop Test (Sim)"], ["Handover", "Terminal tags saved to ops twin"]] },
                id: { badge: "Simulasi Daya", name: "Panel MCC-01 & Jalur Busway", traceTitle: "Audit Pipa Tanam & Sirkuit", rows: [["Konektivitas", "1,149 sirkuit terhubung penuh"], ["Aliran Daya", "Pulsa kuning mengalir di busway"], ["Temuan Putus", "1 cabang mati F-19 ditandai merah"]], trace: [["Nomor Gambar", "Lembar E-04 / MCC-01"], ["Pentanahan", "T. Wijaya · #E-073"], ["Pemeriksa", "Ir. Arif · QC Listrik"], ["Uji Independen", "Uji Isolasi & Sirkuit (Sim)"], ["Serah Terima", "Kode terminal masuk basis pabrik"]] }
              }
            },
            unlitBranch: {
              anchor: [-54, 24, 52], radius: 36,
              lbl: { zh: "未通电支路 F-19", en: "Unlit Branch F-19", id: "Cabang Putus F-19" },
              info: {
                zh: { badge: "断路标红预警", name: "洁净室末端未连通支路 F-19", traceTitle: "暗管坐标与回路核验", rows: [["异常状态", "通电演示未亮灯 · 回路断接"], ["断点定位", "2 层南侧桥架转角缺跨接段"], ["整改闭环", "补齐 4.5 m 桥架与电缆编号"]], trace: [["对应图号", "电气平面图 E-11 · 洁净区"], ["责任班组", "机电三队"], ["现场核查", "李工 · 电气质检"], ["复核要求", "接通后重跑通电连通点亮"], ["当前状态", "未交付 · 已列整改清单"]] },
                en: { badge: "Unlit Alert", name: "Disconnected Cleanroom Branch F-19", traceTitle: "Buried Pipe & Circuit Audit", rows: [["Fault State", "Unlit in power-on sim · Open loop"], ["Break Spot", "Missing tray jumper at Bay 2 South"], ["Action", "Add 4.5 m tray & re-tag feeder"]], trace: [["Drawing Ref", "Sheet E-11 · Cleanroom Lighting"], ["Trade Crew", "MEP Electrical Team 3"], ["Inspector", "Eng. Arif · Elec QA"], ["Re-Test", "Re-run power-on check after fix"], ["Status", "Blocked from ops handover"]] },
                id: { badge: "Putus Merah", name: "Cabang Listrik Terputus F-19", traceTitle: "Audit Pipa Tanam & Sirkuit", rows: [["Status Gangguan", "Tidak menyala saat simulasi daya"], ["Titik Putus", "Sambungan rak kabel selatan kurang"], ["Tindakan", "Pasang 4.5 m rak & kode kabel"]], trace: [["Nomor Gambar", "Lembar E-11 · Ruang Bersih"], ["Tim Kerja", "Tim Listrik MEP 3"], ["Pemeriksa", "Ir. Arif · QC Listrik"], ["Uji Ulang", "Jalankan simulasi daya ulang"], ["Status", "Ditahan sebelum serah pabrik"]] }
              }
            }
          }
        },
        {
          yaw: -0.54, pitch: 0.48, zoom: 1.0, defaultPart: "kl204",
          tabs: {
            zh: { title: "点构件看双口径工程量与计算式出处（防虚报多付）", sub: "不同专业构件按色区分，点击任一框架梁、柱、基础或工艺管道，立即显示所在图号、精确计算式与“标准清单 vs 实际施工”双口径对比，揪出漏项与虚报。", kpis: [["双口径", "清单与施工双算量"], ["48 项", "揪出清单漏项"], ["136 行", "与控制价高度吻合"]] },
            en: { title: "Click Member for Dual-Basis Quantities & Formula Source (Prevent Overbilling)", sub: "Color-coded by trade: click any beam, column, foundation slab, or process pipe to see its drawing sheet, exact calculation formula, and Standard BOQ vs. Site Actual comparison.", kpis: [["Dual-Basis", "BOQ & Site Quantities"], ["48 Items", "Missing BOQ Caught"], ["136 Lines", "Aligned w/ Control Sum"]] },
            id: { title: "Klik Komponen untuk Rumus Hitung & Sumber Gambar (Cegah Kelebihan Tagih)", sub: "Dibedakan per warna disiplin: klik balok, kolom, fondasi, atau pipa proses untuk lihat nomor gambar, rumus pasti, serta perbandingan BOQ Standar vs. Realisasi Lapangan.", kpis: [["Dua Basis", "Volume BOQ & Lapangan"], ["48 Item", "Item Kurang Ditemukan"], ["136 Baris", "Sesuai Harga Kontrol"]] }
          },
          parts: {
            kl204: {
              anchor: [-12, 48, -14], radius: 38,
              lbl: { zh: "框架梁 KL-204", en: "Beam KL-204", id: "Balok KL-204" },
              formulaTag: {
                zh: "KL-204 · 0.35×0.70×7.20m = 1.76 m³ (S-08)",
                en: "KL-204 · 0.35×0.70×7.20m = 1.76 m³ (S-08)",
                id: "KL-204 · 0.35×0.70×7.20m = 1.76 m³ (S-08)"
              },
              shortTag: "1.76 m³ · S-08",
              info: {
                zh: { badge: "混凝土 · 梁", name: "二层主框架梁 KL-204（点击看计算式）", traceTitle: "计算式出处与双口径对账", rows: [["所在图号", "结构施工图 S-08 · 2 层 B 轴"], ["计算式出处", "0.35 m × 0.70 m × 7.20 m = 1.76 m³"], ["双口径对账", "标准清单 1.76 m³ vs 实际施工 1.76 m³"]], trace: [["钢筋明细", "6C25 + C10@150 · 286 kg"], ["扣减规则", "已扣柱头重合 0.14 m³"], ["对账偏差", "零虚报 · 列入 136 行吻合项"], ["复核人员", "李工 · 造价算量复核"], ["确认结论", "公式可溯 · 按实结算"]] },
                en: { badge: "RC Beam", name: "2F Frame Girder KL-204 (Formula)", traceTitle: "Formula Source & Dual-BOQ Audit", rows: [["Drawing Ref", "Sheet S-08 · Level 2 Grid B"], ["Formula", "0.35 m × 0.70 m × 7.20 m = 1.76 m³"], ["Dual-Basis", "Standard BOQ 1.76 m³ vs Site 1.76 m³"]], trace: [["Rebar Tally", "6C25 + C10@150 · 286 kg"], ["Deduction", "Col-joint overlap -0.14 m³ applied"], ["Variance", "Zero overclaim · Matched in 136 lines"], ["Reviewer", "Eng. Arif · QS Audit"], ["Status", "Formula verified · Pay on actual"]] },
                id: { badge: "Balok Beton", name: "Balok Induk KL-204 (Rumus Hitung)", traceTitle: "Sumber Rumus & Audit Dua Basis", rows: [["Nomor Gambar", "Lembar S-08 · Lantai 2 As B"], ["Rumus Hitung", "0.35 m × 0.70 m × 7.20 m = 1.76 m³"], ["Dua Basis", "BOQ Standar 1.76 m³ vs Lapangan 1.76 m³"]], trace: [["Besi Tulangan", "6C25 + C10@150 · 286 kg"], ["Pengurangan", "Tumpang tindih kolom -0.14 m³"], ["Selisih", "Nol lebih tagih · Cocok di 136 baris"], ["Pemeriksa", "Ir. Arif · Audit QS"], ["Status", "Rumus terverifikasi · Sesuai aktual"]] }
              }
            },
            kz12: {
              anchor: [-56, 30, -14], radius: 36,
              lbl: { zh: "框架柱 KZ-12", en: "Column KZ-12", id: "Kolom KZ-12" },
              formulaTag: {
                zh: "KZ-12 · 0.60×0.60×5.80m = 2.09 m³ (S-04)",
                en: "KZ-12 · 0.60×0.60×5.80m = 2.09 m³ (S-04)",
                id: "KZ-12 · 0.60×0.60×5.80m = 2.09 m³ (S-04)"
              },
              shortTag: "2.09 m³ · S-04",
              info: {
                zh: { badge: "混凝土 · 柱", name: "主体框架柱 KZ-12（点击看计算式）", traceTitle: "计算式出处与双口径对账", rows: [["所在图号", "结构施工图 S-04 · A 轴交 1 轴"], ["计算式出处", "0.60 m × 0.60 m × 5.80 m = 2.09 m³"], ["双口径对账", "标准清单 2.09 m³ vs 实际施工 2.16 m³"]], trace: [["差异来源", "基础顶标高深化下移 +0.20 m"], ["钢筋明细", "12C25 + C10@100 · 412 kg"], ["对账提示", "已列入 48 项清单漏算补差核验"], ["复核人员", "陈工 · 结构算量"], ["确认结论", "核减无据增量 · 仅认变更单"]] },
                en: { badge: "RC Column", name: "Main Frame Column KZ-12 (Formula)", traceTitle: "Formula Source & Dual-BOQ Audit", rows: [["Drawing Ref", "Sheet S-04 · Grid A / 1"], ["Formula", "0.60 m × 0.60 m × 5.80 m = 2.09 m³"], ["Dual-Basis", "Standard BOQ 2.09 m³ vs Site 2.16 m³"]], trace: [["Delta Source", "Footing top lowered +0.20 m"], ["Rebar Tally", "12C25 + C10@100 · 412 kg"], ["Audit Flag", "Logged among 48 BOQ variance checks"], ["Reviewer", "Eng. Dewi · Structural QS"], ["Status", "Verified against signed revision"]] },
                id: { badge: "Kolom Beton", name: "Kolom Utama KZ-12 (Rumus Hitung)", traceTitle: "Sumber Rumus & Audit Dua Basis", rows: [["Nomor Gambar", "Lembar S-04 · As A / 1"], ["Rumus Hitung", "0.60 m × 0.60 m × 5.80 m = 2.09 m³"], ["Dua Basis", "BOQ Standar 2.09 m³ vs Lapangan 2.16 m³"]], trace: [["Sumber Selisih", "Elevasi atas fondasi turun +0.20 m"], ["Besi Tulangan", "12C25 + C10@100 · 412 kg"], ["Catatan Audit", "Masuk dalam 48 item selisih BOQ"], ["Pemeriksa", "Ir. Dewi · QS Struktur"], ["Status", "Diakui sesuai revisi resmi"]] }
              }
            },
            jc03: {
              anchor: [-44, 6, 28], radius: 40,
              lbl: { zh: "独立基础 JC-03", en: "Footing JC-03", id: "Fondasi JC-03" },
              formulaTag: {
                zh: "JC-03 · 4.20×3.60×0.85m = 12.85 m³ (S-02)",
                en: "JC-03 · 4.20×3.60×0.85m = 12.85 m³ (S-02)",
                id: "JC-03 · 4.20×3.60×0.85m = 12.85 m³ (S-02)"
              },
              shortTag: "12.85 m³ · S-02",
              info: {
                zh: { badge: "基础工程", name: "重型设备承台基础 JC-03", traceTitle: "计算式出处与双口径对账", rows: [["所在图号", "基础施工图 S-02 · 1–2 轴"], ["计算式出处", "4.20 m × 3.60 m × 0.85 m = 12.85 m³"], ["双口径对账", "标准清单 12.85 m³ vs 施工申报 14.10 m³"]], trace: [["防虚报拦截", "核减超报垫层与放坡 1.25 m³"], ["混凝土级", "C35 抗渗 · 含 100 mm 素垫层"], ["模板面积", "(4.20+3.60)×2×0.85 = 13.26 m²"], ["复核人员", "周工 · 土建监理"], ["确认结论", "阻断多算虚报 · 节省直付成本"]] },
                en: { badge: "Foundation", name: "Equipment Footing Pad JC-03", traceTitle: "Formula Source & Dual-BOQ Audit", rows: [["Drawing Ref", "Sheet S-02 · Grid 1–2"], ["Formula", "4.20 m × 3.60 m × 0.85 m = 12.85 m³"], ["Dual-Basis", "Standard BOQ 12.85 m³ vs Claim 14.10 m³"]], trace: [["Overbill Cut", "Blocked 1.25 m³ unapproved over-pour"], ["Concrete Spec", "C35 Waterproof + 100 mm blinding"], ["Formwork", "(4.20+3.60)×2×0.85 = 13.26 m²"], ["Reviewer", "Eng. Hadi · Civil Supervisor"], ["Status", "Overbilling prevented cleanly"]] },
                id: { badge: "Fondasi", name: "Pelat Fondasi Alat JC-03", traceTitle: "Sumber Rumus & Audit Dua Basis", rows: [["Nomor Gambar", "Lembar S-02 · As 1–2"], ["Rumus Hitung", "4.20 m × 3.60 m × 0.85 m = 12.85 m³"], ["Dua Basis", "BOQ Standar 12.85 m³ vs Klaim 14.10 m³"]], trace: [["Cegah Tagih", "Tolak kelebihan klaim 1.25 m³"], ["Mutu Beton", "C35 Kedap + lantai kerja 100 mm"], ["Bekisting", "(4.20+3.60)×2×0.85 = 13.26 m²"], ["Pemeriksa", "Ir. Hadi · Pengawas Sipil"], ["Status", "Kelebihan tagih berhasil dicegah"]] }
              }
            },
            dn200s2: {
              anchor: [48, 30, 32], radius: 40,
              lbl: { zh: "工艺管道 DN200-S2", en: "Pipe DN200-S2", id: "Pipa DN200-S2" },
              formulaTag: {
                zh: "DN200-S2 · L = 24.6 m · Sch40 (M-12)",
                en: "DN200-S2 · L = 24.6 m · Sch40 (M-12)",
                id: "DN200-S2 · L = 24.6 m · Sch40 (M-12)"
              },
              shortTag: "24.6 m · M-12",
              info: {
                zh: { badge: "工艺管道", name: "工艺主干管 DN200-S2（三维算量）", traceTitle: "计算式出处与双口径对账", rows: [["所在图号", "管道轴测图 M-12 · 管廊 2 层"], ["计算式出处", "直管 21.8 m + 3 弯头等效 2.8 m = 24.6 m"], ["双口径对账", "标准清单漏列 3 片法兰 · 实际已计"]], trace: [["揪出漏项", "补录 DN200 PN16 法兰 6 片"], ["焊口统计", "6 道对焊口 · RT 抽检清单同步"], ["支架重量", "3 组滑动支架 142 kg 单独列项"], ["复核人员", "李工 · 机电造价核对"], ["确认结论", "防施工期扯皮补价 · 一致封口"]] },
                en: { badge: "Process Piping", name: "Main Process Pipe DN200-S2", traceTitle: "Formula Source & Dual-BOQ Audit", rows: [["Drawing Ref", "Isometric Sheet M-12 · Rack L2"], ["Formula", "21.8 m straight + 3 elbows = 24.6 m"], ["Dual-Basis", "Standard BOQ missed 3 flange sets"]], trace: [["Missing Item", "Caught 6 pcs DN200 PN16 flanges"], ["Weld Count", "6 butt welds synced to NDT plan"], ["Supports", "3 sliding shoes (142 kg) itemized"], ["Reviewer", "Eng. Arif · MEP QS"], ["Status", "Missing BOQ fixed pre-tender"]] },
                id: { badge: "Pipa Proses", name: "Pipa Proses Utama DN200-S2", traceTitle: "Sumber Rumus & Audit Dua Basis", rows: [["Nomor Gambar", "Isometrik M-12 · Rak Tingkat 2"], ["Rumus Hitung", "21.8 m lurus + 3 siku = 24.6 m"], ["Dua Basis", "BOQ Standar lupa 3 pasang flensa"]], trace: [["Item Kurang", "Temukan 6 buah flensa DN200 PN16"], ["Jumlah Las", "6 sambungan las masuk daftar NDT"], ["Penyangga", "3 dudukan geser (142 kg) terdata"], ["Pemeriksa", "Ir. Arif · QS MEP"], ["Status", "Kekurangan BOQ beres sebelum kontrak"]] }
              }
            }
          }
        }
      ]
    },
    factory: {
      scenes: [
        {
          yaw: -0.68, pitch: 0.54, zoom: 0.96, defaultPart: "tanks",
          tabs: {
            zh: { title: "绿色能源与油脂加工园 · 3D 数字孪生", sub: "覆盖原料预处理车间、连续分离装置、19 座储罐区、5 MWp 屋顶光伏及装船码头。拖动旋转、滚轮缩放，点击任一储罐、车间或码头泊位查看实时模拟读数。", kpis: [["10", "个厂区单元"], ["19", "座储罐"], ["3D", "可旋转可点击"]] },
            en: { title: "Green Energy & Lipid Processing Park · 3D Digital Twin", sub: "Covers pretreatment hall, continuous separation unit, 19 storage tanks, 5 MWp rooftop solar, and loading jetty. Orbit, zoom, and click any unit for simulated telemetry.", kpis: [["10", "Plant Units"], ["19", "Storage Tanks"], ["3D", "Interactive View"]] },
            id: { title: "Kawasan Energi Hijau & Pengolahan Minyak · Kembaran Digital 3D", sub: "Mencakup unit pra-olah, pemisahan kontinu, 19 tangki simpan, PLTS atap 5 MWp, dan dermaga kapal. Geser putar, gulir zoom, dan klik unit untuk angka simulasi.", kpis: [["10", "Unit Kawasan"], ["19", "Tangki Simpan"], ["3D", "Tampilan Interaktif"]] }
          },
          parts: {
            tanks: {
              anchor: [0, 22, 16], radius: 52,
              lbl: { zh: "19 座储罐区", en: "19-Tank Farm", id: "Area 19 Tangki" },
              info: {
                zh: { unit: "单元：19 座储罐区 · 批次 #SIM-08", nir: [["水分趋势", "1.45% (较上批 1.82% 回落)"], ["酸价波动", "2.9 mgKOH/g (建议预热 +4°C)"]], balance: [["收货原料 (POME/UCO)", "11,160 t"], ["已加工处理量", "7,420 t"], ["主产成品与副产油", "6,158 t"], ["工艺损耗", "890.4 t"], ["原料库存", "3,740 t"]], alarm: ["warn", "循环泵 P-204 振动 4.6 mm/s 偏高 · 请师傅复核（越教越懂）"] },
                en: { unit: "Unit: 19-Tank Farm · #SIM-08", nir: [["NIR Moisture", "1.45% (down from 1.82%)"], ["Acid Value", "2.9 mgKOH/g (Preheat +4°C)"]], balance: [["Received Intake", "11,160 t"], ["Processed Volume", "7,420 t"], ["Main & Co-products", "6,158 t"], ["Process Loss", "890.4 t"], ["Feedstock Stock", "3,740 t"]], alarm: ["warn", "Pump P-204 vibration 4.6 mm/s · Review advised (Teach-back)"] },
                id: { unit: "Unit: Area 19 Tangki · #SIM-08", nir: [["Kadar Air NIR", "1.45% (turun dari 1.82%)"], ["Bilangan Asam", "2.9 mgKOH/g (Saran +4°C)"]], balance: [["Bahan Masuk", "11,160 t"], ["Volume Terolah", "7,420 t"], ["Produk Utama & Samping", "6,158 t"], ["Susut Proses", "890.4 t"], ["Stok Bahan Kini", "3,740 t"]], alarm: ["warn", "Pompa P-204 getaran 4.6 mm/s · Perlu cek teknisi (Latih Suara)"] }
              }
            },
            process: {
              anchor: [-78, 36, -6], radius: 42,
              lbl: { zh: "预处理与分离车间", en: "Separation Unit", id: "Unit Pemisahan" },
              info: {
                zh: { unit: "单元：预处理与连续分离车间", nir: [["进厂水分", "1.45% (自动关联蒸汽微调)"], ["酸价追踪", "2.9 mgKOH/g (预热 +4°C)"]], balance: [["当前投料负荷", "337.0 t/d (97%)"], ["蒸汽单耗", "0.42 t/t (降 2.8% · 模拟)"], ["主收率参考", "83.0% (模拟)"], ["工艺配方", "SOP-SEP-V4 (小试验证)"]], alarm: ["ok", "连续分离塔层温与压力稳态运行（模拟）"] },
                en: { unit: "Unit: Pretreatment & Separation Hall", nir: [["NIR Moisture", "1.45% (Linked to steam trim)"], ["Acid Trend", "2.9 mgKOH/g (+4°C preheat)"]], balance: [["Throughput", "337.0 t/d (97% ref.)"], ["Steam Rate", "0.42 t/t (-2.8% Sim)"], ["Shift Yield", "83.0% (Simulated)"], ["Active Recipe", "SOP-SEP-V4 (Trial verified)"]], alarm: ["ok", "Separation column temps & pressure steady (Simulated)"] },
                id: { unit: "Unit: Pra-olah & Pemisahan Kontinu", nir: [["Kadar Air", "1.45% (Tersinkron ke uap)"], ["Asam", "2.9 mgKOH/g (Saran +4°C)"]], balance: [["Laju Umpan", "337.0 t/hari (97%)"], ["Konsumsi Uap", "0.42 t/t (Turun 2.8%)"], ["Perolehan", "83.0% (Simulasi)"], ["Resep Aktif", "SOP-SEP-V4 (Teruji)"]], alarm: ["ok", "Suhu & tekanan menara pemisah stabil (Simulasi)"] }
              }
            },
            solarBldg: {
              anchor: [68, 34, -22], radius: 40,
              lbl: { zh: "中控楼（屋顶光伏）", en: "Control Bldg (PV)", id: "Kontrol (PLTS)" },
              info: {
                zh: { unit: "单元：中控楼 · 5 MWp 屋顶光伏", nir: [["实时发电功率", "3.26 MW (晴朗日照 · 模拟)"], ["今日累计绿电", "24.8 MWh · 减排 19.3 t"]], balance: [["绿电自用率", "94.2% (模拟)"], ["在线测点", "312 个传感器"], ["沉淀标准", "18 份工厂标准文件"], ["离线缓存", "72 小时断网续传"]], alarm: ["ok", "屋顶逆变器与水回用闭环 90% 运行正常（模拟）"] },
                en: { unit: "Unit: Control Bldg · 5 MWp PV", nir: [["Live Solar", "3.26 MW (Clear sky · Sim)"], ["Today Gen", "24.8 MWh · 19.3 t CO2e"]], balance: [["Self-Use", "94.2% (Simulated)"], ["Active Tags", "312 sensors"], ["Standards", "18 plant SOP packs"], ["Edge Buffer", "72h offline sync"]], alarm: ["ok", "Rooftop inverters & 90% water reuse loop normal (Sim)"] },
                id: { unit: "Unit: Gedung Kontrol · PLTS 5 MWp", nir: [["Daya PLTS", "3.26 MW (Cerah · Simulasi)"], ["Hari Ini", "24.8 MWh · 19.3 t CO2e"]], balance: [["Pakai Sendiri", "94.2% (Simulasi)"], ["Sensor Aktif", "312 titik sensor"], ["Standar", "18 dokumen SOP"], ["Ketahanan", "Simpan offline 72 jam"]], alarm: ["ok", "Inverter atap & daur ulang air 90% normal (Simulasi)"] }
              }
            },
            pier: {
              anchor: [-14, 18, -108], radius: 46,
              lbl: { zh: "码头与油轮泊位", en: "Jetty & Berth", id: "Dermaga Kapal" },
              info: {
                zh: { unit: "单元：装卸码头与油轮泊位（装船臂）", nir: [["在泊船舶", "MT NUSANTARA STAR (模拟)"], ["装卸作业", "PFAD 接卸 650 t · 装船臂密封 OK"]], balance: [["流量计累计", "1,420 t (模拟)"], ["岸基气体", "0.0 ppm (联锁就绪)"], ["船期联动", "下一艘 POME 驳船晚到 2 天"], ["出货证件", "电子身份证随提单生成"]], alarm: ["ok", "装船臂压力、接地与岸基气体监测正常（模拟）"] },
                en: { unit: "Unit: Jetty, Loading Arms & Berth", nir: [["Vessel", "MT NUSANTARA STAR (Sim)"], ["Operation", "650 t PFAD unload · Sealed"]], balance: [["Jetty Meter", "1,420 t (Simulated)"], ["Shore Gas", "0.0 ppm (Interlock OK)"], ["Barge Alert", "Next POME barge +2d late"], ["Batch ID", "Linked to bill of lading"]], alarm: ["ok", "Loading arm pressure, grounding & gas sensors normal (Sim)"] },
                id: { unit: "Unit: Dermaga, Lengan Muat & Kapal", nir: [["Kapal", "MT NUSANTARA STAR (Sim)"], ["Kegiatan", "Bongkar 650 t PFAD · Aman"]], balance: [["Meter Dermaga", "1,420 t (Simulasi)"], ["Gas Dermaga", "0.0 ppm (Siap)"], ["Jadwal", "Tongkang POME telat 2 hari"], ["Identitas", "Terlampir ke dokumen kapal"]], alarm: ["ok", "Tekanan lengan muat, grounding & sensor gas normal (Sim)"] }
              }
            },
            truck: {
              anchor: [-70, 18, 60], radius: 36,
              lbl: { zh: "汽车装车与快检站", en: "Truck Bay & NIR", id: "Area Truk & NIR" },
              info: {
                zh: { unit: "单元：汽车装车区与近红外快检站", nir: [["快检耗时", "28 秒出水分/酸价图谱"], ["今日槽车", "14 车次 · 检出 1 车水分偏高"]], balance: [["检出水分", "2.18% (已分罐存放)"], ["地磅核对", "净重 28.4 t · 照片留档"], ["源头绑定", "关联收集站批次身份证"], ["待发提醒", "PO-2611-05 已入催货单"]], alarm: ["ok", "门禁近红外快扫与地磅联机正常 · 拦截偏湿原料 1 车"] },
                en: { unit: "Unit: Truck Loading Bay & Gate NIR", nir: [["Gate Scan", "28 sec moisture & acid curve"], ["Trucks Today", "14 tankers · 1 wet lot flagged"]], balance: [["Wet Flag", "2.18% (Diverted to hold tank)"], ["Weighbridge", "28.4 t net · Photo archived"], ["Origin Trace", "Linked to collector Batch ID"], ["Pending", "PO-2611-05 on expediting list"]], alarm: ["ok", "Weighbridge & gate NIR scanner normal; 1 wet lot isolated"] },
                id: { unit: "Unit: Area Muat Truk & Gerbang NIR", nir: [["Pindai NIR", "28 detik cek air & asam"], ["Truk Hari Ini", "14 tangki · 1 lot basah"]], balance: [["Temuan Air", "2.18% (Tangki terpisah)"], ["Timbang", "28.4 t neto · Foto arsip"], ["Tautan Asal", "Terhubung ke Kartu Batch"], ["Menunggu", "PO-2611-05 di daftar kejar"]], alarm: ["ok", "Jembatan timbang & pemindai NIR aktif; 1 lot basah dipisah"] }
              }
            },
            pump: {
              anchor: [-22, 22, 72], radius: 34,
              lbl: { zh: "循环泵房 P-204", en: "Pump House P-204", id: "Pompa P-204" },
              info: {
                zh: { unit: "单元：循环泵房 P-204（声振监控）", nir: [["轴承振动", "4.6 mm/s (阈值 4.2 · 偏高)"], ["声纹频段", "2.4 kHz 谐波 (待师傅听音确认)"]], balance: [["绕组温度", "68.5 °C (正常)"], ["运行电流", "41.2 A · 变频 48 Hz"], ["维保档案", "3 个月前更换机械密封"], ["AI 建议", "可标记正常工况“越教越懂”"]], alarm: ["warn", "循环泵 P-204 振动 4.6 mm/s 偏高 · 请师傅复核（越教越懂）"] },
                en: { unit: "Unit: Pump House P-204 (Acoustic/Vib)", nir: [["Bearing Vib", "4.6 mm/s (Limit 4.2 · High)"], ["Sound Band", "2.4 kHz tone (Check advised)"]], balance: [["Winding Temp", "68.5 °C (Normal)"], ["Current", "41.2 A · VFD 48 Hz"], ["Maint. Log", "Seal replaced 3 months ago"], ["AI Tip", "Teach AI if normal under load"]], alarm: ["warn", "Pump P-204 vibration 4.6 mm/s · Review advised (Teach-back)"] },
                id: { unit: "Unit: Rumah Pompa P-204 (Bunyi/Getar)", nir: [["Getar Bantalan", "4.6 mm/s (Batas 4.2 · Tinggi)"], ["Pita Bunyi", "2.4 kHz berkala (Perlu cek)"]], balance: [["Suhu Motor", "68.5 °C (Normal)"], ["Arus Kerja", "41.2 A · VFD 48 Hz"], ["Riwayat", "Segel diganti 3 bulan lalu"], ["Saran AI", "Tandai bila normal saat beban"]], alarm: ["warn", "Pompa P-204 getaran 4.6 mm/s · Perlu cek teknisi (Latih Suara)"] }
              }
            }
          }
        },
        {
          yaw: -0.52, pitch: 0.48, zoom: 1.04, defaultPart: "pump204",
          tabs: {
            zh: { title: "连续精馏塔与设备异响监控模型", sub: "聚焦连续精馏分离塔层温控、进出料质量关联与泵机异响/振动/气体泄漏监测。点击塔层或进料泵查看异常复核与“越教越懂”标记状态。", kpis: [["08", "精馏塔段"], ["24", "声振测点"], ["3D", "可旋转可点击"]] },
            en: { title: "Continuous Distillation Tower & Acoustic Anomaly Twin", sub: "Tracks tray temperatures, intake-to-output links, and pump sound/vibration/gas detectors. Click any column tray or pump to test the teach-back anomaly log.", kpis: [["08", "Tower Trays"], ["24", "Vib/Sound Nodes"], ["3D", "Interactive View"]] },
            id: { title: "Menara Distilasi Kontinu & Pemantauan Bunyi Mesin", sub: "Memantau suhu tiap tingkat menara, kaitan mutu bahan-hasil, serta sensor suara, getaran, dan gas. Klik menara atau pompa untuk detail.", kpis: [["08", "Tingkat Menara"], ["24", "Sensor Getar/Bunyi"], ["3D", "Tampilan Interaktif"]] }
          },
          parts: {
            pump204: {
              anchor: [-54, 18, 44], radius: 36,
              lbl: { zh: "进料泵 P-204 (异响)", en: "Pump P-204 (Alert)", id: "Pompa P-204 (Bunyi)" },
              info: {
                zh: { unit: "单元：塔底进料泵 P-204（异响复核）", nir: [["振动有效值", "4.6 mm/s (基线 2.8 mm/s)"], ["特征声纹", "叶轮气蚀高频音（疑原料偏湿）"]], balance: [["关联联动", "建议排查泵前气泡夹带"], ["轴承温度", "71.2 °C (未超上限 85 °C)"], ["越教越懂", "待现场听音或标记正常工况"], ["处置规矩", "AI 提醒，技术人员拍板"]], alarm: ["warn", "P-204 高频异响 4.6 mm/s · 请复核气蚀或点下方标记正常"] },
                en: { unit: "Unit: Tower Feed Pump P-204", nir: [["Vib RMS", "4.6 mm/s (Base 2.8 mm/s)"], ["Acoustic", "High-freq cavitation signature"]], balance: [["Process Link", "Check suction vapor carry-over"], ["Bearing Temp", "71.2 °C (Limit 85 °C)"], ["Teach-Back", "Awaiting tech confirmation"], ["Rule", "AI alerts; humans decide"]], alarm: ["warn", "P-204 high-freq sound 4.6 mm/s · Review or mark normal below"] },
                id: { unit: "Unit: Pompa Umpan Menara P-204", nir: [["Getaran RMS", "4.6 mm/s (Dasar 2.8 mm/s)"], ["Pola Bunyi", "Nada tinggi kavitasi"]], balance: [["Kaitan Proses", "Periksa uap di sisi hisap"], ["Suhu Bantalan", "71.2 °C (Batas 85 °C)"], ["Belajar", "Tunggu konfirmasi teknisi"], ["Prinsip", "AI ingatkan; manusia putuskan"]], alarm: ["warn", "P-204 bunyi frekuensi tinggi 4.6 mm/s · Periksa atau tandai"] }
              }
            },
            tower102: {
              anchor: [0, 56, -4], radius: 44,
              lbl: { zh: "主精馏塔 T-102", en: "Main Tower T-102", id: "Menara T-102" },
              info: {
                zh: { unit: "单元：主连续精馏塔 T-102（8 段）", nir: [["顶/中/底温度", "168 °C / 214 °C / 246 °C"], ["回流比控制", "1.85 · 匹配高酸价原料微调"]], balance: [["主塔压差", "12.4 kPa (无液泛)"], ["成品快检", "99.1% (近红外匹配高)"], ["节能建议", "再沸器蒸汽可试降 1.5%"], ["标准沉淀", "稳态参数已入 SOP 候选"]], alarm: ["ok", "T-102 塔层温控与进出料关联稳态运行（模拟）"] },
                en: { unit: "Unit: Main Tower T-102 (8 Trays)", nir: [["Top/Mid/Bot", "168 °C / 214 °C / 246 °C"], ["Reflux Ratio", "1.85 · Tuned for intake"]], balance: [["Delta-P", "12.4 kPa (Steady)"], ["Purity NIR", "99.1% curve match"], ["Energy Tip", "Test -1.5% reboiler steam"], ["Standard", "Logged to plant SOP pool"]], alarm: ["ok", "T-102 thermal gradient & quality link steady (Simulated)"] },
                id: { unit: "Unit: Menara Utama T-102 (8 Tingkat)", nir: [["Suhu A/T/B", "168 °C / 214 °C / 246 °C"], ["Rasio Refluks", "1.85 · Sesuai umpan"]], balance: [["Beda Tekan", "12.4 kPa (Stabil)"], ["Mutu NIR", "99.1% cocok kurva"], ["Hemat Energi", "Uji turun uap 1.5%"], ["Standar", "Masuk kandidat SOP pabrik"]], alarm: ["ok", "Gradien suhu T-102 & kaitan mutu stabil (Simulasi)"] }
              }
            },
            tower101: {
              anchor: [-68, 48, -16], radius: 38,
              lbl: { zh: "脱气塔 T-101", en: "Degasser T-101", id: "Menara T-101" },
              info: {
                zh: { unit: "单元：真空脱气脱水塔 T-101", nir: [["进/出水分", "1.45% -> 0.08% (达标)"], ["塔顶真空", "-94 kPa (密封稳态)"]], balance: [["进料温度", "118 °C (联动预热)"], ["不凝气抽排", "引至塔顶冷凝回收"], ["泡沫监控", "液位平稳无波动"], ["运行累计", "1,840 小时 · 状态良"]], alarm: ["ok", "T-101 真空度与脱水效率符合控制区间（模拟）"] },
                en: { unit: "Unit: Vacuum Degasser T-101", nir: [["In/Out Water", "1.45% -> 0.08% (In spec)"], ["Vacuum", "-94 kPa (Steady seal)"]], balance: [["Feed Temp", "118 °C (NIR trimmed)"], ["Vent Gas", "To overhead condenser"], ["Foam Watch", "Radar level smooth"], ["Run Hours", "1,840 hrs · Healthy"]], alarm: ["ok", "T-101 vacuum and moisture stripping on target (Sim)"] },
                id: { unit: "Unit: Menara Vakum T-101", nir: [["Air Masuk/Keluar", "1.45% -> 0.08% (Sesuai)"], ["Vakum", "-94 kPa (Stabil)"]], balance: [["Suhu Umpan", "118 °C (Setel NIR)"], ["Gas Sisa", "Ke kondensor atas"], ["Pantau Busa", "Level radar tenang"], ["Jam Kerja", "1,840 jam · Baik"]], alarm: ["ok", "Vakum dan pengeringan T-101 sesuai target (Simulasi)"] }
              }
            },
            gas08: {
              anchor: [64, 34, 24], radius: 34,
              lbl: { zh: "气体监测 G-08", en: "Gas Node G-08", id: "Sensor Gas G-08" },
              info: {
                zh: { unit: "单元：挥发气体检测节点 G-08", nir: [["可燃气浓度", "0.0% LEL (正常)"], ["硫化氢等", "0.0 ppm (24h 零异常)"]], balance: [["节点自检", "在线 · 标定余 142 天"], ["报警逻辑", "超限声光 + 排风联动"], ["合规边界", "辅助法定安全巡检"], ["覆盖点数", "本区 8 点位在线监听"]], alarm: ["ok", "气体检测网络全点位 0.0 ppm 正常（模拟）"] },
                en: { unit: "Unit: Process Gas Node G-08", nir: [["Combustible", "0.0% LEL (Normal)"], ["Toxic / H2S", "0.0 ppm (Zero alerts)"]], balance: [["Self-Check", "Online · 142 days left"], ["Interlock", "Horn/beacon + exhaust"], ["Boundary", "Aids statutory K3 checks"], ["Coverage", "8 gas nodes on skid"]], alarm: ["ok", "All gas detectors reading 0.0 ppm normal (Simulated)"] },
                id: { unit: "Unit: Detektor Gas G-08", nir: [["Gas Bakar", "0.0% LEL (Normal)"], ["Gas H2S", "0.0 ppm (Nol alarm)"]], balance: [["Cek Mandiri", "Aktif · Sisa 142 hari"], ["Interlock", "Lampu/suara + kipas"], ["Batasan", "Dampingi inspeksi wajib K3"], ["Cakupan", "8 titik di area menara"]], alarm: ["ok", "Seluruh detektor gas terbaca 0.0 ppm normal (Simulasi)"] }
              }
            },
            condenser: {
              anchor: [62, 54, -22], radius: 38,
              lbl: { zh: "塔顶冷凝组", en: "Condenser Skid", id: "Kondensor" },
              info: {
                zh: { unit: "单元：塔顶冷凝与水回用换热组", nir: [["冷却水进/出", "31.2 °C -> 38.6 °C"], ["水回用比例", "90% (回用清洗与补水)"]], balance: [["压差监控", "无结垢预警"], ["热回收量", "每日节汽 ~6.4 t (模拟)"], ["配套泵组", "振动 1.9 mm/s 正常"], ["节能提示", "夜间可调低风机频率"]], alarm: ["ok", "冷凝换热效率与 90% 水回用闭环稳定（模拟）"] },
                en: { unit: "Unit: Condenser & Water Reuse Skid", nir: [["Water In/Out", "31.2 °C -> 38.6 °C"], ["Water Reuse", "90% (To wash & boiler)"]], balance: [["Fouling", "Delta-P clean; no wash due"], ["Heat Saved", "~6.4 t/d steam eq. (Sim)"], ["Circ Pump", "1.9 mm/s normal"], ["Energy Tip", "Lower night fan Hz"]], alarm: ["ok", "Condenser heat exchange & 90% reuse steady (Sim)"] },
                id: { unit: "Unit: Kondensor & Daur Ulang Air", nir: [["Air M/K", "31.2 °C -> 38.6 °C"], ["Daur Ulang", "90% (Ke cuci & boiler)"]], balance: [["Kerak Pipa", "Beda tekan normal"], ["Hemat Panas", "~6.4 t/hari uap (Simulasi)"], ["Pompa", "1.9 mm/s normal"], ["Saran", "Turunkan kipas malam hari"]], alarm: ["ok", "Efisiensi kondensor & daur ulang air 90% stabil (Simulasi)"] }
              }
            }
          }
        }
      ]
    }
  };

  function getLang(cockpit) {
    var l = cockpit.getAttribute("data-lang") || document.documentElement.getAttribute("data-lang") || "zh";
    return (l === "zh" || l === "en" || l === "id") ? l : "en";
  }

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function makeProjector(cx, cy, scale, yaw, pitch) {
    var cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
    var cp = Math.cos(pitch), sp = Math.sin(pitch);
    return function (x, y, z) {
      var x1 = x * cyaw - z * syaw;
      var z1 = x * syaw + z * cyaw;
      var y2 = y * cp - z1 * sp;
      var z2 = y * sp + z1 * cp;
      var cam = 920;
      var persp = cam / Math.max(320, cam - z2);
      return {
        x: cx + x1 * scale * persp,
        y: cy - y2 * scale * persp,
        z: z2,
        s: scale * persp
      };
    };
  }

  function shadeHex(hex, factor) {
    var c = parseInt(hex.slice(1), 16);
    var r = Math.min(255, Math.max(0, Math.round(((c >> 16) & 255) * factor)));
    var g = Math.min(255, Math.max(0, Math.round(((c >> 8) & 255) * factor)));
    var b = Math.min(255, Math.max(0, Math.round((c & 255) * factor)));
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function pushBox(list, proj, x, y, z, w, h, d, color, opts) {
    opts = opts || {};
    var hw = w * 0.5, hd = d * 0.5;
    var pts = [
      proj(x - hw, y, z - hd),
      proj(x + hw, y, z - hd),
      proj(x + hw, y, z + hd),
      proj(x - hw, y, z + hd),
      proj(x - hw, y + h, z - hd),
      proj(x + hw, y + h, z - hd),
      proj(x + hw, y + h, z + hd),
      proj(x - hw, y + h, z + hd)
    ];
    var faces = [
      { idx: [4, 5, 6, 7], shade: 1.12, isTop: true },
      { idx: [3, 2, 6, 7], shade: 0.94 },
      { idx: [1, 2, 6, 5], shade: 0.78 },
      { idx: [0, 1, 5, 4], shade: 0.72 },
      { idx: [0, 3, 7, 4], shade: 0.85 }
    ];
    faces.forEach(function (f) {
      var a = pts[f.idx[0]], b = pts[f.idx[1]], c = pts[f.idx[2]], dd = pts[f.idx[3]];
      var cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      if (!opts.alpha && cross > 0 && !f.isTop) return;
      var zAvg = (a.z + b.z + c.z + dd.z) * 0.25 + (opts.zBias || 0);
      list.push({
        z: zAvg,
        draw: function (ctx) {
          ctx.save();
          if (opts.alpha) ctx.globalAlpha = opts.alpha;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(c.x, c.y);
          ctx.lineTo(dd.x, dd.y);
          ctx.closePath();
          ctx.fillStyle = shadeHex(color, f.shade);
          ctx.fill();
          if (opts.edge !== "none") {
            ctx.strokeStyle = opts.edge || "rgba(15,30,46,0.32)";
            ctx.lineWidth = opts.lineW || 1;
            if (opts.dashed) ctx.setLineDash([4, 3]);
            ctx.stroke();
          }
          if (f.isTop && opts.solar) {
            ctx.strokeStyle = "rgba(147,197,253,0.48)";
            ctx.lineWidth = 0.8;
            for (var r = 1; r <= 3; r++) {
              var t = r / 4;
              ctx.beginPath();
              ctx.moveTo(a.x + (dd.x - a.x) * t, a.y + (dd.y - a.y) * t);
              ctx.lineTo(b.x + (c.x - b.x) * t, b.y + (c.y - b.y) * t);
              ctx.stroke();
            }
            for (var col = 1; col <= 4; col++) {
              var s = col / 5;
              ctx.beginPath();
              ctx.moveTo(a.x + (b.x - a.x) * s, a.y + (b.y - a.y) * s);
              ctx.lineTo(dd.x + (c.x - dd.x) * s, dd.y + (c.y - dd.y) * s);
              ctx.stroke();
            }
          }
          ctx.restore();
        }
      });
    });
  }

  function pushCylinder(list, proj, x, y, z, r, h, color, opts) {
    opts = opts || {};
    var segs = opts.segs || 16;
    var bots = [], tops = [];
    for (var i = 0; i < segs; i++) {
      var ang = (i / segs) * Math.PI * 2;
      var cx = x + Math.cos(ang) * r;
      var cz = z + Math.sin(ang) * r;
      bots.push(proj(cx, y, cz));
      tops.push(proj(cx, y + h, cz));
    }
    var centerTop = proj(x, y + h, z);
    var centerBot = proj(x, y, z);

    for (var i = 0; i < segs; i++) {
      var nxt = (i + 1) % segs;
      var b0 = bots[i], b1 = bots[nxt], t1 = tops[nxt], t0 = tops[i];
      var zMid = (b0.z + b1.z + t0.z + t1.z) * 0.25;
      if (zMid < centerBot.z - r * 0.15) continue;
      var angMid = ((i + 0.5) / segs) * Math.PI * 2;
      var light = 0.72 + 0.34 * Math.cos(angMid + 0.9);
      (function (p0, p1, p2, p3, lf, zm) {
        list.push({
          z: zm,
          draw: function (ctx) {
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.closePath();
            ctx.fillStyle = shadeHex(color, lf);
            ctx.fill();
          }
        });
      })(b0, b1, t1, t0, light, zMid);
    }

    list.push({
      z: centerTop.z + 1,
      draw: function (ctx) {
        ctx.beginPath();
        for (var i = 0; i < segs; i++) {
          if (i === 0) ctx.moveTo(tops[i].x, tops[i].y);
          else ctx.lineTo(tops[i].x, tops[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = shadeHex(color, 1.14);
        ctx.fill();
        ctx.strokeStyle = opts.topEdge || "rgba(15,30,46,0.34)";
        ctx.lineWidth = 1;
        ctx.stroke();
        if (opts.dome) {
          ctx.beginPath();
          ctx.ellipse(centerTop.x, centerTop.y, Math.max(2, r * centerTop.s * 0.45), Math.max(1.2, r * centerTop.s * 0.24), 0, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255,255,255,0.45)";
          ctx.stroke();
        }
      }
    });
  }

  function pushPipe(list, proj, p1, p2, radiusPx, color, opts) {
    opts = opts || {};
    var a = proj(p1[0], p1[1], p1[2]);
    var b = proj(p2[0], p2[1], p2[2]);
    var zm = (a.z + b.z) * 0.5 + (opts.zBias || 0);
    list.push({
      z: zm,
      draw: function (ctx) {
        ctx.save();
        if (opts.alpha) ctx.globalAlpha = opts.alpha;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(2, radiusPx * ((a.s + b.s) * 0.5));
        if (opts.dashed) ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y - 1);
        ctx.lineTo(b.x, b.y - 1);
        ctx.strokeStyle = "rgba(255,255,255,0.45)";
        ctx.lineWidth = Math.max(1, radiusPx * 0.32 * ((a.s + b.s) * 0.5));
        ctx.setLineDash([]);
        ctx.stroke();
        ctx.restore();
      }
    });
  }

  function pushTree(list, proj, x, z, h) {
    var base = proj(x, 0, z);
    var top = proj(x, h, z);
    list.push({
      z: base.z,
      draw: function (ctx) {
        ctx.strokeStyle = "#5C4033";
        ctx.lineWidth = Math.max(1.5, 2.5 * base.s);
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        ctx.lineTo(top.x, top.y);
        ctx.stroke();
        ctx.fillStyle = "#2E7D32";
        ctx.beginPath();
        ctx.arc(top.x, top.y, Math.max(3, 7.5 * top.s), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4CAF50";
        ctx.beginPath();
        ctx.arc(top.x - 1.5, top.y - 1.5, Math.max(2, 4.5 * top.s), 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawSceneBackdrop(ctx, w, h, demoKey, sceneIdx, proj) {
    if (demoKey === "factory" && sceneIdx === 0) {
      var sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#0A2B48");
      sky.addColorStop(0.32, "#195A85");
      sky.addColorStop(0.58, "#1E6F9E");
      sky.addColorStop(1, "#0E3D59");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(186,230,253,0.14)";
      ctx.lineWidth = 1;
      for (var i = 0; i < 12; i++) {
        var yy = h * (0.18 + i * 0.06);
        var xx = (i * 137) % (w * 0.75);
        ctx.beginPath();
        ctx.moveTo(xx, yy);
        ctx.lineTo(xx + 48 + (i % 3) * 24, yy);
        ctx.stroke();
      }
    } else {
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#091827");
      bg.addColorStop(0.55, "#10283E");
      bg.addColorStop(1, "#0B1B2B");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.strokeStyle = (demoKey === "factory" && sceneIdx === 0)
      ? "rgba(255,255,255,0.06)"
      : "rgba(56,189,248,0.12)";
    ctx.lineWidth = 1;
    for (var g = -140; g <= 140; g += 35) {
      var a1 = proj(g, 0, -140), a2 = proj(g, 0, 140);
      ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
      var b1 = proj(-140, 0, g), b2 = proj(140, 0, g);
      ctx.beginPath(); ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
    }
  }

  function buildScenePrimitives(demoKey, sceneIdx, proj, tick, taught) {
    var list = [];

    if (demoKey === "engineering" && sceneIdx === 0) {
      pushBox(list, proj, 0, -4, 0, 260, 4, 190, "#4B5D70", { edge: "rgba(148,163,184,0.35)" });
      pushBox(list, proj, -72, 0, -24, 92, 62, 88, "#386890", { alpha: 0.36, edge: "#7DD3FC" });
      pushBox(list, proj, -72, 28, -24, 88, 3, 84, "#64748B", { alpha: 0.55, edge: "#93C5FD" });
      for (var bx = -112; bx <= -32; bx += 26) {
        pushPipe(list, proj, [bx, 0, -66], [bx, 62, -66], 2.2, "#93C5FD");
        pushPipe(list, proj, [bx, 0, 18], [bx, 62, 18], 2.2, "#93C5FD");
        pushPipe(list, proj, [bx, 62, -66], [bx, 62, 18], 2.4, "#BAE6FD");
      }
      pushBox(list, proj, -72, 62, -24, 74, 4, 62, "#1D4ED8", { solar: true, edge: "#93C5FD" });

      /* Beam sleeve B-14: concrete girder + waterproof sleeve collar + clear sprinkler pass */
      pushBox(list, proj, -26, 39, 18, 10, 11, 34, "#64748B", { edge: "#BAE6FD" });
      pushBox(list, proj, -26, 42, 18, 12, 6, 7, "#0F172A", { edge: "#42BA12" });
      pushPipe(list, proj, [-54, 44, 18], [8, 44, 18], 2.8, "#42BA12");

      for (var rx = -10; rx <= 105; rx += 38) {
        pushBox(list, proj, rx, 0, -34, 4, 46, 4, "#64748B");
        pushBox(list, proj, rx, 0, 10, 4, 46, 4, "#64748B");
        pushPipe(list, proj, [rx, 30, -34], [rx, 30, 10], 2.4, "#94A3B8");
        pushPipe(list, proj, [rx, 44, -34], [rx, 44, 10], 2.4, "#94A3B8");
      }
      pushPipe(list, proj, [-28, 32, -26], [108, 32, -26], 3.2, "#38BDF8");
      pushPipe(list, proj, [-28, 32, -14], [108, 32, -14], 3.2, "#E2E8F0");
      pushPipe(list, proj, [-28, 46, -20], [108, 46, -20], 3.4, "#42BA12");
      pushBox(list, proj, 36, 42, 8, 96, 3, 10, "#F59E0B", { edge: "#FDE68A" });
      pushPipe(list, proj, [18, 32, -14], [18, 44, 24], 2.8, "#EF4444");

      pushBox(list, proj, -18, 0, 62, 54, 4, 34, "#64748B", { edge: "#38BDF8" });
      for (var ex = -36; ex <= 0; ex += 12) {
        for (var ez = 52; ez <= 72; ez += 10) {
          pushCylinder(list, proj, ex, 4, ez, 2.2, 4.5, "#38BDF8", { segs: 8 });
        }
      }

      var bPt = proj(-26, 44, 18);
      list.push({
        z: bPt.z + 50,
        draw: function (ctx) {
          ctx.beginPath();
          ctx.arc(bPt.x, bPt.y, 9, 0, Math.PI * 2);
          ctx.strokeStyle = "#42BA12";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      var cPt = proj(18, 42, 8);
      var pulse = 10 + 4 * Math.sin(tick * 0.08);
      list.push({
        z: cPt.z + 60,
        draw: function (ctx) {
          ctx.beginPath();
          ctx.arc(cPt.x, cPt.y, pulse, 0, Math.PI * 2);
          ctx.strokeStyle = "#EF4444";
          ctx.lineWidth = 2.4;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cPt.x, cPt.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "#F59E0B";
          ctx.fill();
        }
      });
    } else if (demoKey === "engineering" && sceneIdx === 1) {
      var activeTier = Math.floor((tick % 96) / 16);
      var tierCol = function (tIdx, baseC, litC) { return activeTier === tIdx ? litC : baseC; };

      /* Translucent grade slab separating superstructure (y > 0) & deep foundations (y: -36..0) */
      pushBox(list, proj, 0, -2, 0, 236, 3, 152, "#1E3A5F", { alpha: 0.28, edge: "#7DD3FC", dashed: true, zBias: 2 });

      var colsX = [-72, 0, 72];
      var colsZ = [-34, 34];
      colsX.forEach(function (gx) {
        colsZ.forEach(function (gz) {
          pushCylinder(list, proj, gx, -36, gz, 4.2, 28, tierCol(5, "#3B6C8F", "#22D3EE"), { segs: 12 });
          pushBox(list, proj, gx, -8, gz, 22, 8, 22, tierCol(4, "#475569", "#38BDF8"), { edge: activeTier === 4 ? "#5DD61E" : "#94A3B8" });
          pushBox(list, proj, gx, 0, gz, 6.5, 52, 6.5, tierCol(3, "#64748B", "#38BDF8"), { edge: activeTier === 3 ? "#BAE6FD" : "#94A3B8" });
        });
      });

      /* Main girders (Tier 2) + misaligned break joint J-08 at (72, 46, 34) */
      pushBox(list, proj, 0, 24, -34, 150, 5, 6, tierCol(2, "#0E8BE8", "#5DD61E"), { edge: "#BAE6FD" });
      pushBox(list, proj, 0, 24, 34, 150, 5, 6, tierCol(2, "#0E8BE8", "#5DD61E"), { edge: "#BAE6FD" });
      pushBox(list, proj, 0, 46, -34, 150, 6, 6.5, tierCol(2, "#0E8BE8", "#5DD61E"), { edge: "#BAE6FD" });
      pushBox(list, proj, -10, 46, 34, 128, 6, 6.5, tierCol(2, "#0E8BE8", "#5DD61E"), { edge: "#BAE6FD" });
      pushBox(list, proj, 68, 45, 40, 22, 6, 6.5, "#EF4444", { edge: "#FCA5A5" });

      /* Secondary beams (Tier 1) & Roof slab (Tier 0) */
      for (var sx = -72; sx <= 72; sx += 36) {
        pushBox(list, proj, sx, 52, 0, 4, 4, 72, tierCol(1, "#38BDF8", "#8BE053"), { edge: "#E0F2FE" });
      }
      pushBox(list, proj, 0, 57, 0, 164, 4, 84, tierCol(0, "#1D4ED8", "#22D3EE"), { alpha: 0.52, edge: activeTier === 0 ? "#8BE053" : "#7DD3FC" });

      /* Animated downward gravity load pulses traveling from roof (y=58) down to deep piles (y=-34) */
      var healthyCols = [[-72, -34], [-72, 34], [0, -34], [0, 34], [72, -34]];
      healthyCols.forEach(function (hc, ci) {
        var py = 58 - ((tick * 1.45 + ci * 11) % 92);
        var lp = proj(hc[0], py, hc[1]);
        list.push({
          z: lp.z + 55,
          draw: function (ctx) {
            ctx.beginPath();
            ctx.arc(lp.x, lp.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = py >= 0 ? "rgba(93,214,30,0.28)" : "rgba(34,211,238,0.28)";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(lp.x, lp.y, 3.6, 0, Math.PI * 2);
            ctx.fillStyle = py >= 0 ? "#5DD61E" : "#22D3EE";
            ctx.fill();
          }
        });
      });

      var bJoint = proj(72, 46, 34);
      var jPulse = 10 + 4 * Math.sin(tick * 0.1);
      list.push({
        z: bJoint.z + 70,
        draw: function (ctx) {
          ctx.beginPath();
          ctx.arc(bJoint.x, bJoint.y, jPulse, 0, Math.PI * 2);
          ctx.strokeStyle = "#EF4444";
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(bJoint.x, bJoint.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "#F59E0B";
          ctx.fill();
        }
      });
    } else if (demoKey === "engineering" && sceneIdx === 2) {
      pushPipe(list, proj, [-108, -18, 26], [96, -18, 26], 4.2, "#10B981", { zBias: -20 });
      pushPipe(list, proj, [-22, -18, 26], [-22, 6, 26], 3.5, "#10B981", { zBias: -15 });
      pushPipe(list, proj, [-90, -14, -18], [96, -14, -18], 3.8, "#38BDF8", { zBias: -20 });
      pushPipe(list, proj, [36, -14, -74], [36, -14, 44], 3.8, "#38BDF8", { zBias: -20 });
      pushPipe(list, proj, [-70, -10, 56], [76, -10, 56], 2.8, "#94A3B8", { dashed: true, zBias: -20 });

      /* Animated water-fill droplets flowing through underground process & firewater pipes */
      for (var wi = 0; wi < 4; wi++) {
        var wf = ((tick * 0.018 + wi * 0.25) % 1);
        var wp1 = proj(-108 + wf * 204, -18, 26);
        list.push({
          z: wp1.z - 8,
          draw: (function (pt) {
            return function (ctx) {
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 4.4, 0, Math.PI * 2);
              ctx.fillStyle = "#22D3EE";
              ctx.fill();
              ctx.strokeStyle = "#E0F2FE";
              ctx.lineWidth = 1.2;
              ctx.stroke();
            };
          })(wp1)
        });
      }
      for (var fi = 0; fi < 3; fi++) {
        var ff = ((tick * 0.016 + fi * 0.33) % 1);
        var wp2 = proj(-90 + ff * 186, -14, -18);
        var wp3 = proj(36, -14, -74 + ff * 118);
        [wp2, wp3].forEach(function (pt) {
          list.push({
            z: pt.z - 8,
            draw: function (ctx) {
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 3.8, 0, Math.PI * 2);
              ctx.fillStyle = "#7DD3FC";
              ctx.fill();
            }
          });
        });
      }

      /* Semi-transparent slab revealing underground pipe runs */
      pushBox(list, proj, 0, -4, 0, 240, 4, 176, "#1E3A5F", { alpha: 0.36, edge: "#7DD3FC", dashed: true, zBias: 5 });

      /* MCC-01 switchgear & energized busways */
      pushBox(list, proj, 58, 0, 32, 46, 10, 34, "#475569", { edge: "#94A3B8" });
      pushCylinder(list, proj, 48, 10, 32, 6, 18, "#0E8BE8", { dome: true });
      pushCylinder(list, proj, 68, 10, 32, 6, 14, "#42BA12", { dome: true });
      pushPipe(list, proj, [58, 22, 32], [58, 34, -16], 3.4, "#FBBF24");
      pushPipe(list, proj, [58, 34, -16], [-82, 34, -16], 3.6, "#FBBF24");
      pushPipe(list, proj, [48, 22, 16], [-42, 22, 16], 2.8, "#FACC15");

      /* Animated yellow electrical current pulses along lit circuits */
      for (var ei = 0; ei < 3; ei++) {
        var ef = ((tick * 0.025 + ei * 0.33) % 1);
        var ex1 = 58 - ef * 140;
        var ep1 = proj(ex1, 34, -16);
        var ep2 = proj(48 - ef * 90, 22, 16);
        [ep1, ep2].forEach(function (pt) {
          list.push({
            z: pt.z + 40,
            draw: function (ctx) {
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
              ctx.fillStyle = "rgba(250,204,21,0.34)";
              ctx.fill();
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 3.3, 0, Math.PI * 2);
              ctx.fillStyle = "#FEF08A";
              ctx.fill();
            }
          });
        });
      }

      /* One unlit / red disconnected branch circuit F-19 */
      pushPipe(list, proj, [36, 22, 32], [-18, 22, 46], 2.6, "#64748B");
      pushPipe(list, proj, [-34, 24, 52], [-74, 24, 52], 3.0, "#EF4444", { dashed: true });
      var uPt = proj(-54, 24, 52);
      var uPulse = 9 + 3.5 * Math.sin(tick * 0.1);
      list.push({
        z: uPt.z + 55,
        draw: function (ctx) {
          ctx.beginPath();
          ctx.arc(uPt.x, uPt.y, uPulse, 0, Math.PI * 2);
          ctx.strokeStyle = "#EF4444";
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(uPt.x, uPt.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = "#EF4444";
          ctx.fill();
        }
      });
    } else if (demoKey === "engineering" && sceneIdx === 3) {
      pushBox(list, proj, 0, -4, 0, 250, 4, 180, "#334155", { edge: "rgba(148,163,184,0.35)" });

      /* Context frame members in muted translucent slate */
      pushBox(list, proj, 34, 0, -14, 10, 56, 10, "#475569", { alpha: 0.45, edge: "#64748B" });
      pushBox(list, proj, 34, 0, 28, 10, 56, 10, "#475569", { alpha: 0.45, edge: "#64748B" });
      pushBox(list, proj, -56, 0, 28, 10, 56, 10, "#475569", { alpha: 0.45, edge: "#64748B" });
      pushBox(list, proj, -11, 46, 28, 96, 8, 8, "#475569", { alpha: 0.35, edge: "#64748B" });

      /* Color-coded highlighted members: JC-03 (blue), KZ-12 (emerald), KL-204 (amber), DN200-S2 (cyan) */
      pushBox(list, proj, -44, 0, 28, 58, 12, 46, "#0E8BE8", { edge: "#BAE6FD" });
      pushBox(list, proj, -56, 0, -14, 13, 58, 13, "#10B981", { edge: "#6EE7B7" });
      pushBox(list, proj, -11, 45, -14, 96, 11, 11, "#F59E0B", { edge: "#FEF3C7" });
      pushPipe(list, proj, [-78, 30, 32], [88, 30, 32], 4.2, "#22D3EE");
      [-16, 22, 60].forEach(function (fx) {
        pushBox(list, proj, fx, 25, 32, 3.5, 10, 10, "#E0F2FE", { edge: "#0E8BE8" });
      });
    } else if (demoKey === "factory" && sceneIdx === 0) {
      pushBox(list, proj, 0, -6, 18, 280, 6, 200, "#2E6B3E", { edge: "rgba(134,239,172,0.22)" });
      pushBox(list, proj, -4, -1, 12, 224, 3, 152, "#94A3B8", { edge: "#CBD5E1" });
      pushBox(list, proj, -4, 1.5, 48, 214, 0.8, 12, "#475569", { edge: "none" });
      pushBox(list, proj, -44, 1.5, 12, 12, 0.8, 142, "#475569", { edge: "none" });

      pushBox(list, proj, -14, 2, -92, 18, 3, 86, "#CBD5E1", { edge: "#64748B" });
      pushBox(list, proj, -14, 3, -124, 58, 4, 20, "#94A3B8", { edge: "#E2E8F0" });
      pushBox(list, proj, 6, 4, -144, 86, 9, 20, "#1E293B", { edge: "#F87171" });
      pushBox(list, proj, 36, 13, -144, 16, 12, 15, "#F8FAFC", { edge: "#94A3B8" });
      pushPipe(list, proj, [-14, 10, -120], [-14, 18, -138], 2.5, "#38BDF8");
      pushPipe(list, proj, [-4, 10, -120], [-4, 18, -138], 2.5, "#42BA12");
      pushPipe(list, proj, [-14, 8, -56], [-14, 8, -116], 2.4, "#E2E8F0");

      var tankIdx = 0;
      for (var tx = -28; tx <= 32; tx += 20) {
        for (var tz = -16; tz <= 44; tz += 20) {
          if (tankIdx < 16) {
            pushCylinder(list, proj, tx, 2, tz, 7.2, (tankIdx % 3 === 0 ? 22 : 18), "#D8E2EC", { dome: true });
          }
          tankIdx++;
        }
      }
      for (var tx2 = -20; tx2 <= 20; tx2 += 20) {
        pushCylinder(list, proj, tx2, 2, -36, 6.8, 17, "#CBD5E1", { dome: true });
      }

      pushBox(list, proj, -78, 2, -6, 46, 26, 66, "#64748B", { edge: "#CBD5E1" });
      pushCylinder(list, proj, -86, 28, -22, 5.5, 22, "#94A3B8", { dome: true });
      pushCylinder(list, proj, -70, 28, -22, 4.5, 18, "#38BDF8", { dome: true });
      pushPipe(list, proj, [-60, 20, -6], [-28, 20, -6], 2.6, "#CBD5E1");

      pushBox(list, proj, 68, 2, -22, 48, 22, 46, "#E2E8F0", { edge: "#64748B" });
      pushBox(list, proj, 68, 24, -22, 44, 3, 40, "#1D4ED8", { solar: true, edge: "#93C5FD" });
      pushBox(list, proj, 66, 2, 32, 42, 8, 24, "#1D4ED8", { solar: true, edge: "#93C5FD" });

      pushBox(list, proj, -70, 2, 60, 42, 13, 24, "#CBD5E1", { edge: "#475569" });
      pushBox(list, proj, -74, 4, 62, 18, 6, 7, "#0E8BE8");

      pushBox(list, proj, -22, 2, 72, 26, 12, 18, "#475569", { edge: taught ? "#42BA12" : "#F59E0B" });
      pushCylinder(list, proj, -22, 14, 72, 4, 6, taught ? "#42BA12" : "#F59E0B");

      var trees = [[-126, -54], [-128, 12], [-124, 78], [-82, 102], [18, 102], [116, 86], [122, 14], [118, -56]];
      trees.forEach(function (tr) { pushTree(list, proj, tr[0], tr[1], 14); });
    } else {
      pushBox(list, proj, 0, -4, 0, 220, 4, 150, "#334155", { edge: "#64748B" });
      pushBox(list, proj, 0, 0, -4, 168, 6, 92, "#475569", { edge: "#94A3B8" });

      pushCylinder(list, proj, -68, 6, -16, 13, 52, "#64748B", { dome: true });
      pushCylinder(list, proj, -68, 10, -16, 13.6, 12, "#F59E0B", { segs: 16 });
      pushCylinder(list, proj, -68, 38, -16, 13.6, 12, "#38BDF8", { segs: 16 });

      pushCylinder(list, proj, 0, 6, -4, 17, 74, "#94A3B8", { dome: true });
      pushCylinder(list, proj, 0, 8, -4, 17.6, 16, "#EA580C", { segs: 18 });
      pushCylinder(list, proj, 0, 34, -4, 17.6, 16, "#14B8A6", { segs: 18 });
      pushCylinder(list, proj, 0, 60, -4, 17.6, 14, "#38BDF8", { segs: 18 });

      pushPipe(list, proj, [0, 80, -4], [62, 80, -22], 3.4, "#38BDF8");
      pushPipe(list, proj, [62, 80, -22], [62, 44, -22], 3.2, "#38BDF8");
      pushBox(list, proj, 62, 6, -22, 44, 34, 34, "#475569", { edge: "#38BDF8" });
      pushCylinder(list, proj, 62, 40, -22, 11, 14, "#0E8BE8", { dome: true });

      pushBox(list, proj, -54, 6, 44, 24, 12, 18, "#1E293B", { edge: taught ? "#42BA12" : "#F59E0B" });
      pushCylinder(list, proj, -54, 18, 44, 5.5, 9, taught ? "#42BA12" : "#F59E0B");
      pushPipe(list, proj, [-54, 14, 44], [-68, 14, -16], 2.6, "#CBD5E1");
      pushPipe(list, proj, [-42, 14, 44], [0, 14, -4], 2.6, "#CBD5E1");

      pushPipe(list, proj, [64, 6, 24], [64, 46, 24], 2.2, "#94A3B8");
      pushCylinder(list, proj, 64, 44, 24, 4.5, 6, "#42BA12");

      var pPt = proj(-54, 18, 44);
      var waveR = 10 + (tick % 32) * 0.7;
      list.push({
        z: pPt.z + 55,
        draw: function (ctx) {
          ctx.beginPath();
          ctx.arc(pPt.x, pPt.y, waveR, 0, Math.PI * 2);
          ctx.strokeStyle = taught ? "rgba(66,186,18,0.65)" : "rgba(245,158,11,0.75)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    }

    list.sort(function (a, b) { return a.z - b.z; });
    return list;
  }

  function bindCustomCockpit(cockpit, demoKey, section, canvas, custom) {
    var ctx = canvas.getContext("2d");
    var lang = getLang(cockpit);
    var sceneIdx = parseInt(cockpit.getAttribute("data-scene-idx") || "0", 10) || 0;
    var tabSwitched = false;
    var cam = (custom.scenes && custom.scenes[sceneIdx] && custom.scenes[sceneIdx].camera) || custom.camera || { yaw: -0.5, pitch: 0.46, zoom: 1.0 };
    var state = {
      yaw: cam.yaw,
      pitch: cam.pitch,
      zoom: cam.zoom,
      selectedPart: (sceneIdx === 1 && demoKey === "compliance") ? "pillar-hse" : (custom.defaultHotspot || "plot-b1"),
      hoverPart: null,
      tick: 0,
      drag: false,
      moved: false,
      lastX: 0,
      lastY: 0,
      hitBoxes: [],
      cssW: 600,
      cssH: 400
    };

    function getCustomFsLabel(isOn) {
      var tx = custom.i18n && (custom.i18n[lang] || custom.i18n.en);
      if (tx) return isOn ? tx.exitFullscreen : tx.fullscreen;
      var fsMap = {
        zh: ["全屏查看", "退出全屏"],
        en: ["Fullscreen", "Exit Fullscreen"],
        id: ["Layar Penuh", "Keluar Layar Penuh"]
      };
      var pair = fsMap[lang] || fsMap.en;
      return isOn ? pair[1] : pair[0];
    }

    function resizeCanvas() {
      var wrap = canvas.parentElement;
      if (!wrap) return;
      var w = Math.max(260, wrap.clientWidth);
      var h = Math.max(220, wrap.clientHeight);
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      state.cssW = w;
      state.cssH = h;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function updateHud() {
      if (!custom.getHud) return;
      var hud = custom.getHud(lang, sceneIdx, state.selectedPart);
      if (!hud) return;
      var lBox = cockpit.querySelector(".twin-hud-left");
      var rBox = cockpit.querySelector(".twin-hud-right");
      if (lBox && hud.leftHtml) lBox.innerHTML = hud.leftHtml;
      if (rBox && hud.rightHtml) rBox.innerHTML = hud.rightHtml;
    }

    function applyCustomLanguage(nextLang) {
      if (nextLang !== "zh" && nextLang !== "en" && nextLang !== "id") return;
      if (nextLang === lang) return;
      lang = nextLang;
      cockpit.setAttribute("data-lang", lang);

      cockpit.querySelectorAll("[data-twin-lang]").forEach(function (b) {
        var active = b.getAttribute("data-twin-lang") === lang;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      var tx = custom.i18n && (custom.i18n[lang] || custom.i18n.en);
      if (tx) {
        if (tx.canvasAria || tx.heading) {
          canvas.setAttribute("aria-label", tx.canvasAria || tx.heading);
        }
        var hintEl = cockpit.querySelector(".twin-hint");
        if (hintEl) hintEl.textContent = tx.hintBar;
        var fsEl = cockpit.querySelector("[data-twin-fullscreen]");
        if (fsEl) fsEl.textContent = getCustomFsLabel(cockpit.classList.contains("is-fullscreen"));

        if (section) {
          if (section.tagName === "SECTION" && tx.heading) {
            section.setAttribute("aria-label", tx.heading);
          }
          var eyeEl = section.querySelector(".twin-top-row .eyebrow");
          if (eyeEl) eyeEl.textContent = tx.eyebrow;

          var titleEl = section.querySelector("[data-twin-title]");
          if (titleEl) {
            titleEl.textContent = (tabSwitched && tx.tabs && tx.tabs[sceneIdx]) ? tx.tabs[sceneIdx].title : tx.heading;
          }
          var subEl = section.querySelector("[data-twin-subtitle]");
          if (subEl) subEl.textContent = tx.lead;

          (tx.kpis || []).forEach(function (k, ki) {
            var kEl = section.querySelector('[data-twin-kpi="' + ki + '"]');
            if (kEl) {
              var vEl = kEl.querySelector(".twin-kpi-val");
              var lEl = kEl.querySelector(".twin-kpi-lbl");
              if (vEl) vEl.textContent = k.num;
              if (lEl) lEl.textContent = k.lbl;
            }
          });

          var badgeRow = section.querySelector(".twin-badge-row");
          if (badgeRow) {
            var bHtml = '<span class="twin-badge">' + escHtml(tx.conceptBadge) + '</span>';
            (tx.badges || []).forEach(function (b) {
              bHtml += '<span class="badge badge--blue">' + escHtml(b) + '</span>';
            });
            badgeRow.innerHTML = bHtml;
          }

          var modeLblEl = section.querySelector(".twin-mode-bar-label");
          if (modeLblEl) modeLblEl.textContent = tx.modeLabel;

          var tabsEl = section.querySelector(".twin-tabs");
          if (tabsEl && tx.heading) tabsEl.setAttribute("aria-label", tx.heading);

          section.querySelectorAll("[data-twin-tab]").forEach(function (tb) {
            var ti = parseInt(tb.getAttribute("data-twin-tab") || "0", 10) || 0;
            var tObj = tx.tabs && tx.tabs[ti];
            if (!tObj) return;
            var kEl = tb.querySelector(".twin-tab-kicker");
            var tEl = tb.querySelector(".twin-tab-title");
            if (kEl) kEl.textContent = tObj.kicker;
            if (tEl) tEl.textContent = tObj.title;
          });

          var noteEl = section.querySelector(".twin-note");
          if (noteEl) noteEl.textContent = tx.note;
        }
      }

      updateHud();
      drawFrame();
    }

    function drawFrame() {
      var w = state.cssW, h = state.cssH;
      if (w < 40 || h < 40) return;
      var env = {
        w: w,
        h: h,
        yaw: state.yaw,
        pitch: state.pitch,
        zoom: state.zoom,
        t: state.tick * 0.065,
        lang: lang,
        sceneIdx: sceneIdx,
        selectedId: state.selectedPart,
        hoveredId: state.hoverPart
      };
      var rawHits = custom.draw(ctx, env) || env.hitTargets || [];
      var boxes = [];
      for (var i = 0; i < rawHits.length; i++) {
        var ht = rawHits[i];
        var hx = (ht.x !== undefined) ? ht.x : ht.sx;
        var hy = (ht.y !== undefined) ? ht.y : ht.sy;
        boxes.push({
          id: ht.id,
          bx: hx - 46,
          by: hy - 40,
          pw: 92,
          ph: 26,
          px: hx,
          py: hy,
          pr: Math.max(24, ht.r || 22)
        });
      }
      state.hitBoxes = boxes;
    }

    function toLocalXY(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      var sx = canvas.clientWidth ? rect.width / canvas.clientWidth : 1;
      var sy = canvas.clientHeight ? rect.height / canvas.clientHeight : 1;
      return {
        x: (clientX - rect.left) / (sx || 1),
        y: (clientY - rect.top) / (sy || 1)
      };
    }

    function pickHit(lx, ly) {
      for (var i = state.hitBoxes.length - 1; i >= 0; i--) {
        var hb = state.hitBoxes[i];
        if (lx >= hb.bx && lx <= hb.bx + hb.pw && ly >= hb.by && ly <= hb.by + hb.ph) return hb.id;
      }
      for (var j = state.hitBoxes.length - 1; j >= 0; j--) {
        var h2 = state.hitBoxes[j];
        var dx = lx - h2.px, dy = ly - h2.py;
        if (dx * dx + dy * dy <= h2.pr * h2.pr) return h2.id;
      }
      return null;
    }

    canvas.addEventListener("pointerdown", function (e) {
      state.drag = true;
      state.moved = false;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });

    canvas.addEventListener("pointermove", function (e) {
      if (state.drag) {
        var dx = e.clientX - state.lastX;
        var dy = e.clientY - state.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) state.moved = true;
        state.yaw += dx * 0.009;
        state.pitch = Math.max(0.22, Math.min(1.18, state.pitch + dy * 0.007));
        state.lastX = e.clientX;
        state.lastY = e.clientY;
        drawFrame();
      } else {
        var pt = toLocalXY(e.clientX, e.clientY);
        var hit = pickHit(pt.x, pt.y);
        if (hit !== state.hoverPart) {
          state.hoverPart = hit;
          canvas.style.cursor = hit ? "pointer" : "grab";
          drawFrame();
        }
      }
    });

    function endPointer(e) {
      if (!state.drag) return;
      state.drag = false;
      if (!state.moved) {
        var pt = toLocalXY(e.clientX, e.clientY);
        var hit = pickHit(pt.x, pt.y);
        if (hit) {
          state.selectedPart = hit;
          updateHud();
          drawFrame();
        }
      }
    }
    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", function () { state.drag = false; });

    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      var delta = e.deltaY > 0 ? -0.09 : 0.09;
      state.zoom = Math.max(0.65, Math.min(2.15, state.zoom + delta));
      drawFrame();
    }, { passive: false });

    cockpit.addEventListener("click", function (e) {
      var langBtn = e.target.closest("[data-twin-lang]");
      if (langBtn) {
        var nextLang = langBtn.getAttribute("data-twin-lang");
        if (nextLang) applyCustomLanguage(nextLang);
        return;
      }
      var pickBtn = e.target.closest("[data-hotspot-select]");
      if (pickBtn) {
        var hid = pickBtn.getAttribute("data-hotspot-select");
        if (hid) {
          state.selectedPart = hid;
          updateHud();
          drawFrame();
        }
      }
    });

    cockpit.querySelectorAll("[data-twin-zoom]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = btn.getAttribute("data-twin-zoom");
        state.zoom = Math.max(0.65, Math.min(2.15, state.zoom + (dir === "in" ? 0.16 : -0.16)));
        drawFrame();
      });
    });

    var fsBtn = cockpit.querySelector("[data-twin-fullscreen]");
    if (fsBtn) {
      fsBtn.addEventListener("click", function () {
        var on = !cockpit.classList.contains("is-fullscreen");
        cockpit.classList.toggle("is-fullscreen", on);
        fsBtn.textContent = getCustomFsLabel(on);
        setTimeout(resizeCanvas, 30);
      });
    }

    if (section) {
      section.querySelectorAll("[data-twin-tab]").forEach(function (tabBtn) {
        tabBtn.addEventListener("click", function () {
          var nextIdx = parseInt(tabBtn.getAttribute("data-twin-tab") || "0", 10) || 0;
          if (nextIdx === sceneIdx) return;
          sceneIdx = nextIdx;
          tabSwitched = true;
          cockpit.setAttribute("data-scene-idx", String(sceneIdx));

          section.querySelectorAll("[data-twin-tab]").forEach(function (b) {
            var active = (b === tabBtn);
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });

          var tabTitle = tabBtn.querySelector(".twin-tab-title");
          var h2 = section.querySelector("[data-twin-title]");
          if (tabTitle && h2) h2.textContent = tabTitle.textContent;

          var nCam = (custom.scenes && custom.scenes[sceneIdx] && custom.scenes[sceneIdx].camera) || custom.camera || { yaw: -0.5, pitch: 0.46, zoom: 1.0 };
          state.yaw = nCam.yaw;
          state.pitch = nCam.pitch;
          state.zoom = nCam.zoom;
          if (demoKey === "compliance") {
            state.selectedPart = (sceneIdx === 1) ? "pillar-hse" : (custom.defaultHotspot || "node-mill");
          }
          updateHud();
          drawFrame();
        });
      });
    }

    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      var ro = new ResizeObserver(function () { resizeCanvas(); });
      ro.observe(canvas.parentElement);
    }
    window.addEventListener("resize", resizeCanvas);

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      var visible = true;
      if (typeof IntersectionObserver !== "undefined") {
        var io = new IntersectionObserver(function (entries) {
          visible = entries[0] ? entries[0].isIntersecting : true;
        }, { threshold: 0.05 });
        io.observe(cockpit);
      }
      var lastTs = 0;
      function loop(ts) {
        if (!document.body.contains(cockpit)) return;
        if (visible && !state.drag && ts - lastTs > 65) {
          state.tick = (state.tick + 1) % 3600;
          lastTs = ts;
          drawFrame();
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    }

    updateHud();
    resizeCanvas();
  }

  function renderRingCircleJs(pct, color, label, sub, displayText) {
    var pctClamped = Math.max(0, Math.min(100, parseInt(pct, 10) || 0));
    var grad = "conic-gradient(" + escHtml(color) + " " + pctClamped + "%, rgba(110, 185, 255, 0.16) 0)";
    var valText = (displayText !== null && displayText !== undefined) ? String(displayText) : (pctClamped + "%");
    var compactCls = (displayText !== null && displayText !== undefined && valText.length >= 5) ? " hud-ring-val--compact" : "";
    return '<div class="hud-ring">' +
      '<div class="hud-ring-circle" style="background:' + grad + ';">' +
        '<span class="hud-ring-val' + compactCls + '">' + escHtml(valText) + '</span>' +
      '</div>' +
      '<span class="hud-ring-lbl">' + escHtml(label) + '<br><small style="opacity:0.78">' + escHtml(sub) + '</small></span>' +
    '</div>';
  }

  function renderEngSparkSvgJs(uid, planLbl, actLbl) {
    return '<svg class="hud-spark-svg" viewBox="0 0 220 64" width="100%" height="64" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="' + escHtml(uid) + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#38BDF8" stop-opacity="0.34"/>' +
      '<stop offset="100%" stop-color="#38BDF8" stop-opacity="0.02"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<line x1="6" y1="16" x2="214" y2="16" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>' +
      '<line x1="6" y1="34" x2="214" y2="34" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>' +
      '<line x1="6" y1="52" x2="214" y2="52" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>' +
      '<polyline fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" points="8,50 42,44 76,37 110,30 144,23 178,16 212,11"/>' +
      '<polygon fill="url(#' + escHtml(uid) + ')" points="8,52 8,50 42,46 76,40 110,34 144,28 178,23 212,19 212,52"/>' +
      '<polyline fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="8,50 42,46 76,40 110,34 144,28 178,23 212,19"/>' +
      '<circle cx="212" cy="19" r="3.2" fill="#38BDF8"/>' +
      '<text x="8" y="11" fill="#9BBAD6" font-size="8.5" font-family="ui-monospace, monospace">' + escHtml(planLbl) + '</text>' +
      '<text x="118" y="11" fill="#38BDF8" font-size="8.5" font-family="ui-monospace, monospace">' + escHtml(actLbl) + '</text>' +
      '</svg>';
  }

  function renderFac24hSvgJs(uid, unitLbl, valLbl) {
    return '<svg class="hud-spark-svg" viewBox="0 0 220 66" width="100%" height="66" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="' + escHtml(uid) + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#22D3EE" stop-opacity="0.38"/>' +
      '<stop offset="100%" stop-color="#22D3EE" stop-opacity="0.02"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<line x1="6" y1="16" x2="214" y2="16" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>' +
      '<line x1="6" y1="35" x2="214" y2="35" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>' +
      '<line x1="6" y1="54" x2="214" y2="54" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>' +
      '<polygon fill="url(#' + escHtml(uid) + ')" points="6,54 6,40 32,37 58,32 84,25 110,20 136,21 162,25 188,29 214,31 214,54"/>' +
      '<polyline fill="none" stroke="#22D3EE" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="6,40 32,37 58,32 84,25 110,20 136,21 162,25 188,29 214,31"/>' +
      '<circle cx="110" cy="20" r="2.8" fill="#22D3EE"/>' +
      '<circle cx="214" cy="31" r="3.2" fill="#5DD61E"/>' +
      '<text x="8" y="11" fill="#9BBAD6" font-size="8.5" font-family="ui-monospace, monospace">' + escHtml(unitLbl) + '</text>' +
      '<text x="212" y="11" text-anchor="end" fill="#22D3EE" font-size="9.5" font-weight="700" font-family="ui-monospace, monospace">' + escHtml(valLbl) + '</text>' +
      '</svg>';
  }

  function bindCockpit(cockpit) {
    if (cockpit.dataset.twinBound === "1") return;
    cockpit.dataset.twinBound = "1";

    var demoKey = cockpit.getAttribute("data-twin-demo");
    var section = cockpit.closest(".twin-sec") || cockpit.parentElement;
    var canvas = cockpit.querySelector("[data-twin-canvas]");
    if (!canvas) return;
    if (!DATA[demoKey]) {
      var customs = window.__TWIN_CUSTOM_SCENES || {};
      if (customs[demoKey]) {
        bindCustomCockpit(cockpit, demoKey, section, canvas, customs[demoKey]);
      } else {
        cockpit.dataset.twinBound = "";
      }
      return;
    }
    var ctx = canvas.getContext("2d");

    var uidSeed = ++uidCounter;
    var lang = getLang(cockpit);
    var sceneIdx = parseInt(cockpit.getAttribute("data-scene-idx") || "0", 10) || 0;
    var sceneCfg = DATA[demoKey].scenes[sceneIdx];
    var state = {
      yaw: sceneCfg.yaw,
      pitch: sceneCfg.pitch,
      zoom: sceneCfg.zoom,
      selectedPart: sceneCfg.defaultPart,
      hoverPart: null,
      taught: false,
      tick: 0,
      drag: false,
      moved: false,
      lastX: 0,
      lastY: 0,
      hitBoxes: [],
      cssW: 600,
      cssH: 400
    };

    function getCoreFsLabel(isOn) {
      var i18n = TWIN_I18N[demoKey] && (TWIN_I18N[demoKey][lang] || TWIN_I18N[demoKey].en);
      if (i18n) return isOn ? i18n.exitFullscreen : i18n.fullscreen;
      var fsMap = {
        zh: ["全屏查看", "退出全屏"],
        en: ["Fullscreen", "Exit Fullscreen"],
        id: ["Layar Penuh", "Keluar Layar Penuh"]
      };
      var pair = fsMap[lang] || fsMap.en;
      return isOn ? pair[1] : pair[0];
    }

    function resizeCanvas() {
      var wrap = canvas.parentElement;
      if (!wrap) return;
      var w = Math.max(260, wrap.clientWidth);
      var h = Math.max(220, wrap.clientHeight);
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      state.cssW = w;
      state.cssH = h;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function renderCoreHudPanels(i18n) {
      if (!i18n) return;
      var hl = i18n.hudLeft;
      var hr = i18n.hudRight;
      var lBox = cockpit.querySelector(".twin-hud-left");
      var rBox = cockpit.querySelector(".twin-hud-right");

      var ovHtml = (hl.overview || []).map(function (kv) {
        return '<div class="hud-stat"><span class="hud-stat-lbl">' + escHtml(kv[0]) + '</span><span class="hud-stat-val">' + escHtml(kv[1]) + '</span></div>';
      }).join("");

      if (demoKey === "engineering") {
        if (lBox) {
          var selHtml = (hl.selectedRows || []).map(function (kv) {
            return '<div class="hud-kv-row"><span>' + escHtml(kv[0]) + '</span><strong>' + escHtml(kv[1]) + '</strong></div>';
          }).join("");
          var weldHtml = (hl.weldRows || []).map(function (kv) {
            return '<div class="hud-kv-row"><span>' + escHtml(kv[0]) + '</span><strong>' + escHtml(kv[1]) + '</strong></div>';
          }).join("");
          lBox.innerHTML =
            '<div class="hud-sec-title"><span>' + escHtml(hl.overviewTitle) + '</span><span class="hud-live-sub">' + escHtml(hl.overviewSub) + '</span></div>' +
            '<div class="hud-kv-grid">' + ovHtml + '</div>' +
            '<div data-hud-selected>' +
              '<div class="hud-sec-title"><span>' + escHtml(hl.selectedTitle) + '</span><span class="hud-chip">' + escHtml(hl.selectedBadge) + '</span></div>' +
              '<div class="hud-sel-name">' + escHtml(hl.selectedName) + '</div>' +
              '<div class="hud-kv-list">' + selHtml + '</div>' +
            '</div>' +
            '<div data-hud-trace>' +
              '<div class="hud-sec-title"><span>' + escHtml(hl.weldTitle) + '</span></div>' +
              '<div class="hud-kv-list">' + weldHtml + '</div>' +
            '</div>';
        }
        if (rBox) {
          var alertsHtml = (hr.alerts || []).map(function (al) {
            return '<div class="hud-status-' + (al[0] === "warn" ? "warn" : "ok") + '">' + escHtml(al[1]) + '</div>';
          }).join("");
          var ringsHtml = (hr.rings || []).map(function (r) {
            return renderRingCircleJs(r[0], r[1], r[2], r[3], r.length > 4 ? r[4] : null);
          }).join("");
          var sparkSvg = renderEngSparkSvgJs("eng-spark-" + lang + "-" + uidSeed, hr.sparkPlan, hr.sparkAct);
          rBox.innerHTML =
            '<div data-hud-progress>' +
              '<div class="hud-sec-title"><span>' + escHtml(hr.progTitle) + '</span><span>' + escHtml(hr.progBadge) + '</span></div>' +
              '<div class="hud-kpi-big"><strong class="hud-kpi-val">' + escHtml(hr.progStat) + '</strong><span>' + escHtml(hr.progDesc) + '</span></div>' +
              sparkSvg +
            '</div>' +
            '<div data-hud-alerts>' +
              '<div class="hud-sec-title"><span>' + escHtml(hr.alertsTitle) + '</span></div>' +
              '<div class="hud-alerts-stack">' + alertsHtml + '</div>' +
            '</div>' +
            '<div>' +
              '<div class="hud-sec-title"><span>' + escHtml(hr.ringTitle) + '</span><span>' + escHtml(hr.ringRef) + '</span></div>' +
              '<div class="hud-rings">' + ringsHtml + '</div>' +
            '</div>';
        }
      } else {
        if (lBox) {
          var nirHtml = (hl.nirRows || []).map(function (kv) {
            return '<div class="hud-kv-row"><span>' + escHtml(kv[0]) + '</span><strong>' + escHtml(kv[1]) + '</strong></div>';
          }).join("");
          var balHtml = (hl.balanceRows || []).map(function (kv) {
            return '<div class="hud-kv-row"><span>' + escHtml(kv[0]) + '</span><strong>' + escHtml(kv[1]) + '</strong></div>';
          }).join("");
          lBox.innerHTML =
            '<div class="hud-sec-title"><span>' + escHtml(hl.overviewTitle) + '</span><span class="hud-live-sub">' + escHtml(hl.overviewSub) + '</span></div>' +
            '<div class="hud-kv-grid">' + ovHtml + '</div>' +
            '<div data-hud-nir>' +
              '<div class="hud-sec-title"><span>' + escHtml(hl.nirTitle) + '</span></div>' +
              '<div class="hud-sel-name">' + escHtml(hl.nirUnit) + '</div>' +
              '<div class="hud-kv-list">' + nirHtml + '</div>' +
            '</div>' +
            '<div data-hud-balance>' +
              '<div class="hud-sec-title"><span>' + escHtml(hl.balanceTitle) + '</span><span>' + escHtml(hl.balanceBadge) + '</span></div>' +
              '<div class="hud-kv-list">' + balHtml + '</div>' +
            '</div>';
        }
        if (rBox) {
          var solarHtml = (hr.solarCards || []).map(function (kv) {
            return '<div class="hud-stat"><span class="hud-stat-lbl">' + escHtml(kv[0]) + '</span><span class="hud-stat-val" style="color:#FBBF24">' + escHtml(kv[1]) + '</span></div>';
          }).join("");
          var facRingsHtml = (hr.rings || []).map(function (r) {
            return renderRingCircleJs(r[0], r[1], r[2], r[3], r.length > 4 ? r[4] : null);
          }).join("");
          var chart24h = renderFac24hSvgJs("fac-24h-" + lang + "-" + uidSeed, hr.chartUnit, hr.chartVal);
          rBox.innerHTML =
            '<div data-hud-output>' +
              '<div class="hud-sec-title"><span>' + escHtml(hr.chartTitle) + '</span><span>' + escHtml(hr.chartBadge) + '</span></div>' +
              chart24h +
            '</div>' +
            '<div data-hud-solar>' +
              '<div class="hud-sec-title"><span>' + escHtml(hr.solarTitle) + '</span><span>' + escHtml(hr.solarBadge) + '</span></div>' +
              '<div class="hud-kv-grid hud-solar-grid">' + solarHtml + '</div>' +
            '</div>' +
            '<div>' +
              '<div class="hud-sec-title"><span>' + escHtml(hr.ringRef) + '</span></div>' +
              '<div class="hud-rings">' + facRingsHtml + '</div>' +
            '</div>' +
            '<div data-hud-alarm>' +
              '<div class="hud-sec-title"><span>' + escHtml(hr.alarmTitle) + '</span></div>' +
              '<div class="hud-status-warn" data-alarm-box><span data-alarm-msg>' + escHtml(hr.alarmMsg) + '</span></div>' +
              '<button type="button" class="hud-teach-btn" data-twin-teach>' + escHtml(hr.teachBtn) + '</button>' +
            '</div>';
        }
      }
    }

    function applyTwinLanguage(nextLang) {
      if (nextLang !== "zh" && nextLang !== "en" && nextLang !== "id") return;
      if (nextLang === lang) return;
      lang = nextLang;
      cockpit.setAttribute("data-lang", lang);

      cockpit.querySelectorAll("[data-twin-lang]").forEach(function (b) {
        var active = b.getAttribute("data-twin-lang") === lang;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      var i18n = TWIN_I18N[demoKey] && (TWIN_I18N[demoKey][lang] || TWIN_I18N[demoKey].en);
      if (i18n) {
        var hintEl = cockpit.querySelector(".twin-hint");
        if (hintEl) hintEl.textContent = i18n.hint;
        var rstEl = cockpit.querySelector("[data-twin-reset]");
        if (rstEl) rstEl.textContent = i18n.resetView;
        var fsEl = cockpit.querySelector("[data-twin-fullscreen]");
        if (fsEl) fsEl.textContent = getCoreFsLabel(cockpit.classList.contains("is-fullscreen"));

        if (section) {
          if (section.tagName === "SECTION" && i18n.sectionAria) {
            section.setAttribute("aria-label", i18n.sectionAria);
          }
          var eyeEl = section.querySelector(".twin-top-row .eyebrow");
          if (eyeEl) eyeEl.textContent = i18n.eyebrow;

          var tabData = (i18n.tabs && i18n.tabs[sceneIdx]) || null;
          var sc = DATA[demoKey].scenes[sceneIdx];
          var scTab = sc && sc.tabs ? (sc.tabs[lang] || sc.tabs.en) : null;
          var titleTxt = tabData ? tabData.title : (scTab ? scTab.title : "");
          var subTxt = tabData ? tabData.subtitle : (scTab ? scTab.sub : "");
          var kpisArr = tabData ? tabData.kpis : (scTab ? scTab.kpis : []);

          var titleEl = section.querySelector("[data-twin-title]");
          var subEl = section.querySelector("[data-twin-subtitle]");
          if (titleEl && titleTxt) titleEl.textContent = titleTxt;
          if (subEl && subTxt) subEl.textContent = subTxt;
          kpisArr.forEach(function (k, ki) {
            var kEl = section.querySelector('[data-twin-kpi="' + ki + '"]');
            if (kEl) {
              var nEl = kEl.querySelector(".twin-kpi-val");
              var lEl = kEl.querySelector(".twin-kpi-lbl");
              if (nEl) nEl.textContent = k[0];
              if (lEl) lEl.textContent = k[1];
            }
          });

          var badgeEl = section.querySelector(".twin-badge-row .twin-badge");
          if (badgeEl) badgeEl.textContent = i18n.conceptBadge;

          var modeLblEl = section.querySelector(".twin-mode-bar-label");
          if (modeLblEl) modeLblEl.textContent = i18n.modeLabel;

          var tabsListEl = section.querySelector(".twin-tabs");
          if (tabsListEl && i18n.sectionAria) tabsListEl.setAttribute("aria-label", i18n.sectionAria);

          section.querySelectorAll("[data-twin-tab]").forEach(function (tb) {
            var ti = parseInt(tb.getAttribute("data-twin-tab") || "0", 10) || 0;
            var tItem = i18n.tabs && i18n.tabs[ti];
            if (!tItem) return;
            var kSpan = tb.querySelector(".twin-tab-kicker");
            var tSpan = tb.querySelector(".twin-tab-title");
            if (kSpan) kSpan.textContent = tItem.badge;
            if (tSpan) tSpan.textContent = tItem.title;
          });

          var noteEl = section.querySelector(".twin-note");
          if (noteEl) noteEl.textContent = i18n.note;
        }

        renderCoreHudPanels(i18n);
      }

      updateHud();
      drawFrame();
    }

    function updateHud() {
      var curScene = DATA[demoKey].scenes[sceneIdx];
      var part = curScene.parts[state.selectedPart];
      if (!part) return;
      var pInfo = part.info[lang] || part.info.en;

      if (demoKey === "engineering") {
        var selBox = cockpit.querySelector("[data-hud-selected]");
        if (selBox) {
          var badgeEl = selBox.querySelector(".hud-chip");
          var nameEl = selBox.querySelector(".hud-sel-name");
          var listEl = selBox.querySelector(".hud-kv-list");
          if (badgeEl) badgeEl.textContent = pInfo.badge;
          if (nameEl) nameEl.textContent = pInfo.name;
          if (listEl) {
            listEl.innerHTML = pInfo.rows.map(function (r) {
              return '<div class="hud-kv-row"><span>' + escHtml(r[0]) + '</span><strong>' + escHtml(r[1]) + '</strong></div>';
            }).join("");
          }
        }
        var traceBox = cockpit.querySelector("[data-hud-trace]");
        if (traceBox && pInfo.trace) {
          var tTitle = traceBox.querySelector(".hud-sec-title span");
          if (tTitle && pInfo.traceTitle) tTitle.textContent = pInfo.traceTitle;
          var tList = traceBox.querySelector(".hud-kv-list");
          if (tList) {
            tList.innerHTML = pInfo.trace.map(function (r) {
              return '<div class="hud-kv-row"><span>' + escHtml(r[0]) + '</span><strong>' + escHtml(r[1]) + '</strong></div>';
            }).join("");
          }
        }
      } else {
        var nirBox = cockpit.querySelector("[data-hud-nir]");
        if (nirBox) {
          var uEl = nirBox.querySelector(".hud-sel-name");
          var nList = nirBox.querySelector(".hud-kv-list");
          if (uEl) uEl.textContent = pInfo.unit;
          if (nList) {
            nList.innerHTML = pInfo.nir.map(function (r) {
              return '<div class="hud-kv-row"><span>' + escHtml(r[0]) + '</span><strong>' + escHtml(r[1]) + '</strong></div>';
            }).join("");
          }
        }
        var balBox = cockpit.querySelector("[data-hud-balance]");
        if (balBox && pInfo.balance) {
          var bList = balBox.querySelector(".hud-kv-list");
          if (bList) {
            bList.innerHTML = pInfo.balance.map(function (r) {
              return '<div class="hud-kv-row"><span>' + escHtml(r[0]) + '</span><strong>' + escHtml(r[1]) + '</strong></div>';
            }).join("");
          }
        }
        var alarmBox = cockpit.querySelector("[data-alarm-box]");
        var teachBtn = cockpit.querySelector("[data-twin-teach]");
        if (alarmBox && pInfo.alarm) {
          var msgEl = alarmBox.querySelector("[data-alarm-msg]");
          var lvl = state.taught ? "ok" : pInfo.alarm[0];
          alarmBox.className = (lvl === "warn") ? "hud-status-warn" : "hud-status-ok";
          if (msgEl) {
            msgEl.textContent = (state.taught && pInfo.alarm[0] === "warn")
              ? (lang === "zh" ? "已记住正常工况声纹，其余异常继续报警" : (lang === "id" ? "Pola bunyi normal diingat; kejanggalan lain tetap aktif" : "Sound profile learned; other anomalies stay active"))
              : pInfo.alarm[1];
          }
          if (teachBtn) teachBtn.style.display = (lvl === "warn" && !state.taught) ? "block" : "none";
        }
      }
    }

    function drawFrame() {
      var w = state.cssW, h = state.cssH;
      if (w < 40 || h < 40) return;
      var baseScale = Math.min(w, h) / 315 * state.zoom;
      var proj = makeProjector(w * 0.5, h * 0.55, baseScale, state.yaw, state.pitch);

      drawSceneBackdrop(ctx, w, h, demoKey, sceneIdx, proj);
      var list = buildScenePrimitives(demoKey, sceneIdx, proj, state.tick, state.taught);
      for (var i = 0; i < list.length; i++) list[i].draw(ctx);

      var curScene = DATA[demoKey].scenes[sceneIdx];
      var hitBoxes = [];
      var placedBoxes = [];
      var compact = w < 480;
      ctx.font = (compact ? "700 10px " : "700 11px ") + "-apple-system, BlinkMacSystemFont, sans-serif";

      Object.keys(curScene.parts).forEach(function (pid) {
        var pt = curScene.parts[pid];
        var p3 = proj(pt.anchor[0], pt.anchor[1], pt.anchor[2]);
        var isSel = (pid === state.selectedPart);
        var isHov = (pid === state.hoverPart);

        if (isSel) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(p3.x, p3.y, compact ? 13 : 17, 0, Math.PI * 2);
          ctx.strokeStyle = "#5DD61E";
          ctx.lineWidth = 2.2;
          ctx.setLineDash([4, 3]);
          ctx.stroke();
          ctx.restore();
        }

        var lbl = pt.lbl[lang] || pt.lbl.en;
        var tw = ctx.measureText(lbl).width;
        var pw = tw + (compact ? 14 : 18);
        var ph = compact ? 20 : 23;
        var minX = (w > 900 && !compact) ? 268 + pw * 0.5 : 8 + pw * 0.5;
        var maxX = (w > 900 && !compact) ? w - 268 - pw * 0.5 : w - 8 - pw * 0.5;
        var lx = Math.max(minX, Math.min(maxX, p3.x));
        var ly = Math.max(44, Math.min(h - 46, p3.y - (compact ? 22 : 26)));
        var bx = lx - pw * 0.5, by = ly - ph * 0.5;

        ctx.save();
        ctx.strokeStyle = isSel ? "#5DD61E" : "rgba(125,211,252,0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p3.x, p3.y);
        ctx.lineTo(lx, ly + ph * 0.5);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p3.x, p3.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? "#5DD61E" : "#38BDF8";
        ctx.fill();

        ctx.fillStyle = isSel ? "rgba(16,68,26,0.92)" : (isHov ? "rgba(14,139,232,0.9)" : "rgba(10,25,41,0.85)");
        ctx.strokeStyle = isSel ? "#5DD61E" : (isHov ? "#BAE6FD" : "rgba(56,189,248,0.45)");
        ctx.lineWidth = isSel ? 1.6 : 1;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx, by, pw, ph, 5);
        else ctx.rect(bx, by, pw, ph);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#F8FAFC";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(lbl, lx, ly + 0.5);
        ctx.restore();

        placedBoxes.push({ x1: bx - 3, y1: by - 3, x2: bx + pw + 3, y2: by + ph + 3 });
        hitBoxes.push({ id: pid, bx: bx, by: by, pw: pw, ph: ph, px: p3.x, py: p3.y, pr: compact ? 22 : 28 });
      });

      if (demoKey === "engineering" && sceneIdx === 3) {
        var partOrder = [state.selectedPart].concat(Object.keys(curScene.parts).filter(function (k) { return k !== state.selectedPart; }));
        partOrder.forEach(function (pid, oi) {
          if (compact && oi > 0) return;
          var pt = curScene.parts[pid];
          if (!pt) return;
          var tagStr = (oi === 0)
            ? ((pt.formulaTag && (pt.formulaTag[lang] || pt.formulaTag.en)) || pt.shortTag)
            : pt.shortTag;
          if (!tagStr) return;

          var p3 = proj(pt.anchor[0], pt.anchor[1], pt.anchor[2]);
          ctx.save();
          ctx.font = (oi === 0 ? "700 10.5px " : "600 9.5px ") + "ui-monospace, SFMono-Regular, Menlo, monospace";
          var tw2 = ctx.measureText(tagStr).width;
          var fw = tw2 + 14;
          var fh = oi === 0 ? 20 : 18;
          var minFX = (w > 900 && !compact) ? 268 + fw * 0.5 : 8 + fw * 0.5;
          var maxFX = (w > 900 && !compact) ? w - 268 - fw * 0.5 : w - 8 - fw * 0.5;
          var fx = Math.max(minFX, Math.min(maxFX, p3.x));
          var fy = Math.max(52, Math.min(h - 48, p3.y + (oi === 0 ? 24 : 20)));
          var fbx = fx - fw * 0.5, fby = fy - fh * 0.5;

          var hitsExisting = placedBoxes.some(function (rb) {
            return !(fbx + fw < rb.x1 || fbx > rb.x2 || fby + fh < rb.y1 || fby > rb.y2);
          });
          if (oi > 0 && hitsExisting) {
            ctx.restore();
            return;
          }

          ctx.strokeStyle = oi === 0 ? "rgba(251,191,36,0.72)" : "rgba(56,189,248,0.45)";
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 2]);
          ctx.beginPath();
          ctx.moveTo(p3.x, p3.y);
          ctx.lineTo(fx, fby);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = oi === 0 ? "rgba(11,27,44,0.94)" : "rgba(10,22,36,0.82)";
          ctx.strokeStyle = oi === 0 ? "#FBBF24" : "rgba(125,211,252,0.45)";
          ctx.lineWidth = oi === 0 ? 1.4 : 1;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(fbx, fby, fw, fh, 4);
          else ctx.rect(fbx, fby, fw, fh);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = oi === 0 ? "#FDE68A" : "#BAE6FD";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(tagStr, fx, fy + 0.5);
          ctx.restore();

          placedBoxes.push({ x1: fbx - 3, y1: fby - 3, x2: fbx + fw + 3, y2: fby + fh + 3 });
        });
      }

      state.hitBoxes = hitBoxes;
    }

    function toLocalXY(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      var sx = canvas.clientWidth ? rect.width / canvas.clientWidth : 1;
      var sy = canvas.clientHeight ? rect.height / canvas.clientHeight : 1;
      return {
        x: (clientX - rect.left) / (sx || 1),
        y: (clientY - rect.top) / (sy || 1)
      };
    }

    function pickHit(lx, ly) {
      for (var i = state.hitBoxes.length - 1; i >= 0; i--) {
        var hb = state.hitBoxes[i];
        if (lx >= hb.bx && lx <= hb.bx + hb.pw && ly >= hb.by && ly <= hb.by + hb.ph) return hb.id;
      }
      for (var j = state.hitBoxes.length - 1; j >= 0; j--) {
        var h2 = state.hitBoxes[j];
        var dx = lx - h2.px, dy = ly - h2.py;
        if (dx * dx + dy * dy <= h2.pr * h2.pr) return h2.id;
      }
      return null;
    }

    canvas.addEventListener("pointerdown", function (e) {
      state.drag = true;
      state.moved = false;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });

    canvas.addEventListener("pointermove", function (e) {
      if (state.drag) {
        var dx = e.clientX - state.lastX;
        var dy = e.clientY - state.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) state.moved = true;
        state.yaw += dx * 0.009;
        state.pitch = Math.max(0.24, Math.min(1.18, state.pitch + dy * 0.007));
        state.lastX = e.clientX;
        state.lastY = e.clientY;
        drawFrame();
      } else {
        var pt = toLocalXY(e.clientX, e.clientY);
        var hit = pickHit(pt.x, pt.y);
        if (hit !== state.hoverPart) {
          state.hoverPart = hit;
          canvas.style.cursor = hit ? "pointer" : "grab";
          drawFrame();
        }
      }
    });

    function endPointer(e) {
      if (!state.drag) return;
      state.drag = false;
      if (!state.moved) {
        var pt = toLocalXY(e.clientX, e.clientY);
        var hit = pickHit(pt.x, pt.y);
        if (hit) {
          state.selectedPart = hit;
          updateHud();
          drawFrame();
        }
      }
    }
    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", function () { state.drag = false; });

    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      var delta = e.deltaY > 0 ? -0.09 : 0.09;
      state.zoom = Math.max(0.65, Math.min(2.15, state.zoom + delta));
      drawFrame();
    }, { passive: false });

    cockpit.querySelectorAll("[data-twin-zoom]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = btn.getAttribute("data-twin-zoom");
        state.zoom = Math.max(0.65, Math.min(2.15, state.zoom + (dir === "in" ? 0.16 : -0.16)));
        drawFrame();
      });
    });

    var resetBtn = cockpit.querySelector("[data-twin-reset]");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        var sc = DATA[demoKey].scenes[sceneIdx];
        state.yaw = sc.yaw;
        state.pitch = sc.pitch;
        state.zoom = sc.zoom;
        state.selectedPart = sc.defaultPart;
        state.taught = false;
        updateHud();
        drawFrame();
      });
    }

    cockpit.addEventListener("click", function (e) {
      var langEl = e.target.closest("[data-twin-lang]");
      if (langEl) {
        var nextLang = langEl.getAttribute("data-twin-lang");
        if (nextLang) applyTwinLanguage(nextLang);
        return;
      }
      var teachEl = e.target.closest("[data-twin-teach]");
      if (teachEl) {
        state.taught = true;
        updateHud();
        drawFrame();
      }
    });

    var fsBtn = cockpit.querySelector("[data-twin-fullscreen]");
    if (fsBtn) {
      fsBtn.addEventListener("click", function () {
        var on = !cockpit.classList.contains("is-fullscreen");
        cockpit.classList.toggle("is-fullscreen", on);
        fsBtn.textContent = getCoreFsLabel(on);
        setTimeout(resizeCanvas, 30);
      });
    }

    if (section) {
      section.querySelectorAll("[data-twin-tab]").forEach(function (tabBtn) {
        tabBtn.addEventListener("click", function () {
          var nextIdx = parseInt(tabBtn.getAttribute("data-twin-tab") || "0", 10) || 0;
          if (nextIdx === sceneIdx || !DATA[demoKey].scenes[nextIdx]) return;
          sceneIdx = nextIdx;
          cockpit.setAttribute("data-scene-idx", String(sceneIdx));

          section.querySelectorAll("[data-twin-tab]").forEach(function (b) {
            var active = (b === tabBtn);
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });

          var sc = DATA[demoKey].scenes[sceneIdx];
          var i18nTab = TWIN_I18N[demoKey] && TWIN_I18N[demoKey][lang] && TWIN_I18N[demoKey][lang].tabs && TWIN_I18N[demoKey][lang].tabs[sceneIdx];
          var txt = sc.tabs[lang] || sc.tabs.en;
          var titleTxt = i18nTab ? i18nTab.title : txt.title;
          var subTxt = i18nTab ? i18nTab.subtitle : txt.sub;
          var kpisArr = i18nTab ? i18nTab.kpis : txt.kpis;
          var titleEl = section.querySelector("[data-twin-title]");
          var subEl = section.querySelector("[data-twin-subtitle]");
          if (titleEl) titleEl.textContent = titleTxt;
          if (subEl) subEl.textContent = subTxt;
          kpisArr.forEach(function (k, ki) {
            var kEl = section.querySelector('[data-twin-kpi="' + ki + '"]');
            if (kEl) {
              var nEl = kEl.querySelector(".twin-kpi-val");
              var lEl = kEl.querySelector(".twin-kpi-lbl");
              if (nEl) nEl.textContent = k[0];
              if (lEl) lEl.textContent = k[1];
            }
          });

          state.yaw = sc.yaw;
          state.pitch = sc.pitch;
          state.zoom = sc.zoom;
          state.selectedPart = sc.defaultPart;
          updateHud();
          drawFrame();
        });
      });
    }

    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      var ro = new ResizeObserver(function () { resizeCanvas(); });
      ro.observe(canvas.parentElement);
    }
    window.addEventListener("resize", resizeCanvas);

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      var visible = true;
      if (typeof IntersectionObserver !== "undefined") {
        var io = new IntersectionObserver(function (entries) {
          visible = entries[0] ? entries[0].isIntersecting : true;
        }, { threshold: 0.05 });
        io.observe(cockpit);
      }
      var lastTs = 0;
      function loop(ts) {
        if (!document.body.contains(cockpit)) return;
        if (visible && !state.drag && ts - lastTs > 65) {
          state.tick = (state.tick + 1) % 3600;
          lastTs = ts;
          drawFrame();
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    }

    updateHud();
    resizeCanvas();
  }

  window.__initTwinDemos = function (root) {
    ensureHelperStyles();
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-twin-demo]");
    for (var i = 0; i < nodes.length; i++) {
      bindCockpit(nodes[i]);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      window.__initTwinDemos();
    });
  } else {
    window.__initTwinDemos();
  }

  if (typeof MutationObserver !== "undefined") {
    var spa = document.getElementById("spa-main");
    if (spa) {
      var mo = new MutationObserver(function () {
        window.__initTwinDemos(spa);
      });
      mo.observe(spa, { childList: true });
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".twin-cockpit.is-fullscreen").forEach(function (el) {
        el.classList.remove("is-fullscreen");
        var b = el.querySelector("[data-twin-fullscreen]");
        if (b) {
          var l = getLang(el);
          b.textContent = l === "zh" ? "全屏查看" : (l === "id" ? "Layar Penuh" : "Fullscreen");
        }
        window.dispatchEvent(new Event("resize"));
      });
    }
  });
})();

(function () {
  var REDLINE_MARGIN = 25;
  var BREAKER_SWING = 35;
  var CIF_FREIGHT = 28;

  var DAILY_90 = [{"date":"2026-09-14","kpbn_idr":15820,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":985.72,"gapki_usd":980.72,"netback_usd":980.72,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-15","kpbn_idr":15770,"kpbn_delta":-50,"kpbn_status":"成交","fob_usd":982.61,"gapki_usd":977.61,"netback_usd":977.61,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-16","kpbn_idr":15730,"kpbn_delta":-40,"kpbn_status":"成交","fob_usd":980.12,"gapki_usd":975.12,"netback_usd":975.12,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-17","kpbn_idr":15765,"kpbn_delta":35,"kpbn_status":"成交","fob_usd":982.3,"gapki_usd":977.3,"netback_usd":977.3,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-18","kpbn_idr":15710,"kpbn_delta":-55,"kpbn_status":"成交","fob_usd":978.87,"gapki_usd":973.87,"netback_usd":973.87,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-19","kpbn_idr":15695,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":977.94,"gapki_usd":972.94,"netback_usd":972.94,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-20","kpbn_idr":15680,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":977.0,"gapki_usd":972.0,"netback_usd":972.0,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-21","kpbn_idr":15620,"kpbn_delta":-60,"kpbn_status":"WD","fob_usd":973.26,"gapki_usd":968.26,"netback_usd":968.26,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-22","kpbn_idr":15560,"kpbn_delta":-60,"kpbn_status":"成交","fob_usd":969.52,"gapki_usd":964.52,"netback_usd":964.52,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-23","kpbn_idr":15590,"kpbn_delta":30,"kpbn_status":"成交","fob_usd":971.39,"gapki_usd":966.39,"netback_usd":966.39,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-24","kpbn_idr":15535,"kpbn_delta":-55,"kpbn_status":"成交","fob_usd":967.97,"gapki_usd":962.97,"netback_usd":962.97,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-25","kpbn_idr":15480,"kpbn_delta":-55,"kpbn_status":"WD","fob_usd":964.54,"gapki_usd":959.54,"netback_usd":959.54,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-26","kpbn_idr":15465,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":963.61,"gapki_usd":958.61,"netback_usd":958.61,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-27","kpbn_idr":15450,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":962.67,"gapki_usd":957.67,"netback_usd":957.67,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-28","kpbn_idr":15410,"kpbn_delta":-40,"kpbn_status":"成交","fob_usd":960.18,"gapki_usd":955.18,"netback_usd":955.18,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-29","kpbn_idr":15360,"kpbn_delta":-50,"kpbn_status":"成交","fob_usd":957.06,"gapki_usd":952.06,"netback_usd":952.06,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-09-30","kpbn_idr":15325,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":954.88,"gapki_usd":949.88,"netback_usd":949.88,"hr_usd":1007.51,"bk_usd":148.0,"pe_usd":125.94},{"date":"2026-10-01","kpbn_idr":15355,"kpbn_delta":30,"kpbn_status":"成交","fob_usd":956.75,"gapki_usd":951.75,"netback_usd":951.75,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-02","kpbn_idr":15290,"kpbn_delta":-65,"kpbn_status":"成交","fob_usd":952.7,"gapki_usd":947.7,"netback_usd":947.7,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-03","kpbn_idr":15275,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":951.77,"gapki_usd":946.77,"netback_usd":946.77,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-04","kpbn_idr":15260,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":950.83,"gapki_usd":945.83,"netback_usd":945.83,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-05","kpbn_idr":15215,"kpbn_delta":-45,"kpbn_status":"WD","fob_usd":948.03,"gapki_usd":943.03,"netback_usd":943.03,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-06","kpbn_idr":15170,"kpbn_delta":-45,"kpbn_status":"成交","fob_usd":945.22,"gapki_usd":940.22,"netback_usd":940.22,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-07","kpbn_idr":15205,"kpbn_delta":35,"kpbn_status":"成交","fob_usd":947.4,"gapki_usd":942.4,"netback_usd":942.4,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-08","kpbn_idr":15160,"kpbn_delta":-45,"kpbn_status":"成交","fob_usd":944.6,"gapki_usd":939.6,"netback_usd":939.6,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-09","kpbn_idr":15115,"kpbn_delta":-45,"kpbn_status":"WD","fob_usd":941.8,"gapki_usd":936.8,"netback_usd":936.8,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-10","kpbn_idr":15100,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":940.86,"gapki_usd":935.86,"netback_usd":935.86,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-11","kpbn_idr":15085,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":939.93,"gapki_usd":934.93,"netback_usd":934.93,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-12","kpbn_idr":15045,"kpbn_delta":-40,"kpbn_status":"成交","fob_usd":937.44,"gapki_usd":932.44,"netback_usd":932.44,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-13","kpbn_idr":15010,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":935.25,"gapki_usd":930.25,"netback_usd":930.25,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-14","kpbn_idr":15030,"kpbn_delta":20,"kpbn_status":"成交","fob_usd":936.5,"gapki_usd":931.5,"netback_usd":931.5,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-15","kpbn_idr":14980,"kpbn_delta":-50,"kpbn_status":"WD","fob_usd":933.39,"gapki_usd":928.39,"netback_usd":928.39,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-16","kpbn_idr":14935,"kpbn_delta":-45,"kpbn_status":"成交","fob_usd":930.58,"gapki_usd":925.58,"netback_usd":925.58,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-17","kpbn_idr":14920,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":929.65,"gapki_usd":924.65,"netback_usd":924.65,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-18","kpbn_idr":14905,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":928.71,"gapki_usd":923.71,"netback_usd":923.71,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-19","kpbn_idr":14870,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":926.53,"gapki_usd":921.53,"netback_usd":921.53,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-20","kpbn_idr":14840,"kpbn_delta":-30,"kpbn_status":"成交","fob_usd":924.66,"gapki_usd":919.66,"netback_usd":919.66,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-21","kpbn_idr":14885,"kpbn_delta":45,"kpbn_status":"成交","fob_usd":927.47,"gapki_usd":922.47,"netback_usd":922.47,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-22","kpbn_idr":14910,"kpbn_delta":25,"kpbn_status":"成交","fob_usd":929.02,"gapki_usd":924.02,"netback_usd":924.02,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-23","kpbn_idr":14855,"kpbn_delta":-55,"kpbn_status":"WD","fob_usd":925.6,"gapki_usd":920.6,"netback_usd":920.6,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-24","kpbn_idr":14840,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":924.66,"gapki_usd":919.66,"netback_usd":919.66,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-25","kpbn_idr":14825,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":923.73,"gapki_usd":918.73,"netback_usd":918.73,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-26","kpbn_idr":14790,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":921.55,"gapki_usd":916.55,"netback_usd":916.55,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-27","kpbn_idr":14750,"kpbn_delta":-40,"kpbn_status":"成交","fob_usd":919.05,"gapki_usd":914.05,"netback_usd":914.05,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-28","kpbn_idr":14780,"kpbn_delta":30,"kpbn_status":"成交","fob_usd":920.92,"gapki_usd":915.92,"netback_usd":915.92,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-29","kpbn_idr":14730,"kpbn_delta":-50,"kpbn_status":"WD","fob_usd":917.81,"gapki_usd":912.81,"netback_usd":912.81,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-30","kpbn_idr":14695,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":915.63,"gapki_usd":910.63,"netback_usd":910.63,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-10-31","kpbn_idr":14680,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":914.69,"gapki_usd":909.69,"netback_usd":909.69,"hr_usd":1042.15,"bk_usd":178.0,"pe_usd":130.27},{"date":"2026-11-01","kpbn_idr":14665,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":913.76,"gapki_usd":908.76,"netback_usd":908.76,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-02","kpbn_idr":14620,"kpbn_delta":-45,"kpbn_status":"成交","fob_usd":910.95,"gapki_usd":905.95,"netback_usd":905.95,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-03","kpbn_idr":14585,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":908.77,"gapki_usd":903.77,"netback_usd":903.77,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-04","kpbn_idr":14615,"kpbn_delta":30,"kpbn_status":"成交","fob_usd":910.64,"gapki_usd":905.64,"netback_usd":905.64,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-05","kpbn_idr":14570,"kpbn_delta":-45,"kpbn_status":"WD","fob_usd":907.84,"gapki_usd":902.84,"netback_usd":902.84,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-06","kpbn_idr":14530,"kpbn_delta":-40,"kpbn_status":"成交","fob_usd":905.35,"gapki_usd":900.35,"netback_usd":900.35,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-07","kpbn_idr":14515,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":904.41,"gapki_usd":899.41,"netback_usd":899.41,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-08","kpbn_idr":14500,"kpbn_delta":-15,"kpbn_status":"WD","fob_usd":903.48,"gapki_usd":898.48,"netback_usd":898.48,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-09","kpbn_idr":14475,"kpbn_delta":-25,"kpbn_status":"WD","fob_usd":901.92,"gapki_usd":896.92,"netback_usd":896.92,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-10","kpbn_idr":14450,"kpbn_delta":-25,"kpbn_status":"成交","fob_usd":900.36,"gapki_usd":895.36,"netback_usd":895.36,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-11","kpbn_idr":14470,"kpbn_delta":20,"kpbn_status":"成交","fob_usd":901.61,"gapki_usd":896.61,"netback_usd":896.61,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-12","kpbn_idr":14440,"kpbn_delta":-30,"kpbn_status":"成交","fob_usd":899.74,"gapki_usd":894.74,"netback_usd":894.74,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-13","kpbn_idr":14385,"kpbn_delta":-55,"kpbn_status":"WD","fob_usd":896.31,"gapki_usd":891.31,"netback_usd":891.31,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-14","kpbn_idr":14355,"kpbn_delta":-30,"kpbn_status":"WD","fob_usd":894.44,"gapki_usd":889.44,"netback_usd":889.44,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-15","kpbn_idr":14330,"kpbn_delta":-25,"kpbn_status":"WD","fob_usd":892.88,"gapki_usd":887.88,"netback_usd":887.88,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-16","kpbn_idr":14295,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":890.7,"gapki_usd":885.7,"netback_usd":885.7,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-17","kpbn_idr":14245,"kpbn_delta":-50,"kpbn_status":"成交","fob_usd":887.59,"gapki_usd":882.59,"netback_usd":882.59,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-18","kpbn_idr":14190,"kpbn_delta":-55,"kpbn_status":"成交","fob_usd":884.16,"gapki_usd":879.16,"netback_usd":879.16,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-19","kpbn_idr":14100,"kpbn_delta":-90,"kpbn_status":"WD","fob_usd":878.55,"gapki_usd":873.55,"netback_usd":873.55,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-20","kpbn_idr":14025,"kpbn_delta":-75,"kpbn_status":"WD","fob_usd":873.88,"gapki_usd":868.88,"netback_usd":868.88,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-21","kpbn_idr":13980,"kpbn_delta":-45,"kpbn_status":"WD","fob_usd":871.08,"gapki_usd":866.08,"netback_usd":866.08,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-22","kpbn_idr":13950,"kpbn_delta":-30,"kpbn_status":"WD","fob_usd":869.21,"gapki_usd":864.21,"netback_usd":864.21,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-23","kpbn_idr":13895,"kpbn_delta":-55,"kpbn_status":"成交","fob_usd":865.78,"gapki_usd":860.78,"netback_usd":860.78,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-24","kpbn_idr":13820,"kpbn_delta":-75,"kpbn_status":"WD","fob_usd":861.11,"gapki_usd":856.11,"netback_usd":856.11,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-25","kpbn_idr":13785,"kpbn_delta":-35,"kpbn_status":"成交","fob_usd":858.93,"gapki_usd":853.93,"netback_usd":853.93,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-26","kpbn_idr":13739,"kpbn_delta":-46,"kpbn_status":"WD","fob_usd":856.06,"gapki_usd":851.06,"netback_usd":851.06,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-27","kpbn_idr":14008,"kpbn_delta":269,"kpbn_status":"成交","fob_usd":872.82,"gapki_usd":867.82,"netback_usd":867.82,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-28","kpbn_idr":14035,"kpbn_delta":27,"kpbn_status":"WD","fob_usd":874.5,"gapki_usd":869.5,"netback_usd":869.5,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-29","kpbn_idr":14062,"kpbn_delta":27,"kpbn_status":"WD","fob_usd":876.19,"gapki_usd":871.19,"netback_usd":871.19,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-11-30","kpbn_idr":14088,"kpbn_delta":26,"kpbn_status":"成交","fob_usd":877.81,"gapki_usd":872.81,"netback_usd":872.81,"hr_usd":978.9,"bk_usd":124.0,"pe_usd":122.36},{"date":"2026-12-01","kpbn_idr":14165,"kpbn_delta":77,"kpbn_status":"成交","fob_usd":882.6,"gapki_usd":877.6,"netback_usd":877.6,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-02","kpbn_idr":14235,"kpbn_delta":70,"kpbn_status":"成交","fob_usd":886.97,"gapki_usd":881.97,"netback_usd":881.97,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-03","kpbn_idr":14300,"kpbn_delta":65,"kpbn_status":"成交","fob_usd":891.02,"gapki_usd":886.02,"netback_usd":886.02,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-04","kpbn_idr":14350,"kpbn_delta":50,"kpbn_status":"成交","fob_usd":894.13,"gapki_usd":889.13,"netback_usd":889.13,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-05","kpbn_idr":14360,"kpbn_delta":10,"kpbn_status":"WD","fob_usd":894.75,"gapki_usd":889.75,"netback_usd":889.75,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-06","kpbn_idr":14368,"kpbn_delta":8,"kpbn_status":"WD","fob_usd":895.25,"gapki_usd":890.25,"netback_usd":890.25,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-07","kpbn_idr":14375,"kpbn_delta":7,"kpbn_status":"成交","fob_usd":895.69,"gapki_usd":890.69,"netback_usd":890.69,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-08","kpbn_idr":14108,"kpbn_delta":-267,"kpbn_status":"WD","fob_usd":879.05,"gapki_usd":874.05,"netback_usd":874.05,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-09","kpbn_idr":14188,"kpbn_delta":80,"kpbn_status":"成交","fob_usd":884.04,"gapki_usd":879.04,"netback_usd":879.04,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-10","kpbn_idr":14320,"kpbn_delta":132,"kpbn_status":"成交","fob_usd":892.26,"gapki_usd":887.26,"netback_usd":887.26,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-11","kpbn_idr":14360,"kpbn_delta":40,"kpbn_status":"成交","fob_usd":894.75,"gapki_usd":889.75,"netback_usd":889.75,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9},{"date":"2026-12-12","kpbn_idr":14380,"kpbn_delta":20,"kpbn_status":"成交","fob_usd":896.0,"gapki_usd":891.0,"netback_usd":891.0,"hr_usd":951.18,"bk_usd":124.0,"pe_usd":118.9}];

  var COMMODITIES = {
    cpo:  { anchor: 896, netback: 891, costs: [620, 95, 75, 52], baseMargin: 46, lo: 7, hi: 13 },
    pome: { anchor: 778, netback: 772, costs: [515, 88, 72, 49], baseMargin: 48, lo: 8, hi: 12 },
    pfad: { anchor: 835, netback: 830, costs: [565, 90, 74, 51], baseMargin: 47, lo: 8, hi: 12 },
    uco:  { anchor: 968, netback: 962, costs: [685, 96, 78, 56], baseMargin: 48, lo: 10, hi: 14 },
    pk:   { anchor: 648, netback: 642, costs: [425, 72, 65, 42], baseMargin: 40, lo: 7, hi: 11 }
  };

  var PORTS = {
    dumai: 0,
    belawan: 4,
    balikpapan: 8,
    gresik: 11
  };

  var QTY_ADJ = { "500": 6, "1500": 0, "3000": -6 };
  var FREQ_ADJ = { spot: 4, monthly: 0, annual: -5 };

  var I18N = {
    zh: {
      comm: { cpo: "CPO 毛棕榈油", pome: "POME 油", pfad: "PFAD 棕榈脂肪酸", uco: "UCO 废弃食用油", pk: "PK 棕榈仁" },
      port: { dumai: "Dumai 杜迈港", belawan: "Belawan 勿拉湾港", balikpapan: "Balikpapan 巴厘巴板港", gresik: "Gresik 锦石港" },
      qty:  { "500": "500 t", "1500": "1,500 t", "3000": "3,000 t" },
      freq: { spot: "单次现货", monthly: "月度滚动", annual: "年度长协" },
      statusMatched: "成交",
      statusWdShort: "WD",
      statusWdNote: "WD 最高投标",
      dateBadgeLatest: "收盘基准 · 2026-12-12",
      dateBadgeHist: function (d) { return "正在查看 · " + d + " 收盘"; },
      netbackLbl: "GAPKI / 离岸净价参考",
      ledgerCountFmt: function (n) { return "共 " + n + " 天收盘记录"; },
      chartAria: "近 30 天及 90 天 KPBN、主港 FOB 与 GAPKI 离岸逐日收盘对比走势图",
      appliedPrefix: "历史收盘风控复盘：",
      appliedClear: "恢复今日基准 (2026-12-12)",
      pubLabel: "公开市场参考区间",
      pubNotice: "仅公开市场参考区间，不含企业内部底价；正式报价请联系下方 WhatsApp 顾问",
      pubCif: "含模拟海运费 +$28/t",
      pubFob: "离岸装船参考口径",
      floorNoteBase: "含 4 维模拟成本合计 · 点击 −/+ 按 $5/t 实时调测",
      floorNoteAdj: "含港口调节与海运模拟项：",
      bannerOkTitle: "风控校验通过 · 4 道防线正常，允许生成差异化报价单",
      bannerOkSub: "底线成本低于外部参考锚点，单吨毛利高于 $25/t 利润红线，24h 波动处于 $35/t 阈值内。",
      bannerLockTitle: "已锁定报价权限 · 禁止对外输出",
      bannerReview: "已推送至管理层人工复核",
      reasonAnchor: "现货锚定倒挂预警（底线成本高于外部参考价）",
      reasonValve: "跌破动态利润红线（单吨毛利低于 $25/t）",
      reasonBreaker: "24h 波动超过 $35/t 熔断阈值",
      chkAnchorName: "① 现货锚定校验",
      chkValveName: "② 动态利润阀门",
      chkBreakerName: "③ 24h 波动熔断",
      chkSnapName: "④ 历史追溯快照",
      pillAnchorOk: "正常",
      pillAnchorBad: "倒挂预警 · 严禁报价",
      pillValveOk: "达标",
      pillValveBad: "低于红线 · 已锁权",
      pillBreakerOk: "稳态",
      pillBreakerBad: "已熔断 · 转管理层复核",
      pillSnapOk: "可倒查",
      descAnchorOk: function (fl, an, nb) { return "底线 $" + fl + "/t ≤ 外部参考 $" + an + "/t（离岸反推 $" + nb + "/t）"; },
      descAnchorBad: function (fl, an, diff) { return "底线 $" + fl + "/t 高于外部参考 $" + an + "/t（倒挂 $" + diff + "/t），严禁对外报价"; },
      descValveOk: function (sp) { return "当前价差 " + fmtSigned(sp) + "/t ≥ 动态利润红线 $25/t"; },
      descValveBad: function (sp) { return "当前价差 " + fmtSigned(sp) + "/t 低于利润红线 $25/t，报价权限已锁定"; },
      descBreakerOk: function (sw) { return "24h 测算波动 ±$" + sw + "/t ≤ 熔断阈值 $35/t"; },
      descBreakerBad: function (sw) { return "24h 测算波动 ±$" + sw + "/t 超过 $35/t 阈值，已自动熔断并转管理层人工复核"; },
      descSnap: function (n) { return "已封存 " + n + " 条快照 · 支持按单倒查底层参数"; },
      quoteRec: "建议对外报价",
      quoteBlocked: "报价已锁定（风控拦截）",
      quoteFormula: "实时底线成本 + 合理利润空间",
      quoteBlockedSub: "触发风控防线 · 需管理层人工复核解锁",
      quoteMargin: "预计单吨毛利空间",
      quoteAnchor: "外部锚定参考",
      btnGenOk: "📄 生成差异化报价单并封存快照",
      btnGenLock: "🔒 风控已锁权 · 需管理层人工复核",
      snapStatusOk: "校验通过 · 已封存",
      snapApproverOk: "风控自动核验放行（模拟）",
      snapDetailTitle: "底层参数快照回溯卡",
      dTs: "封存时间",
      dSpec: "交易规格",
      dDims: "四维成本拆解（USD/t）",
      dFloor: "核算底线成本",
      dAnchor: "外部市场锚定",
      dQuote: "封存对外报价",
      dSpread: "单吨毛利空间",
      dSwing: "24h 测算波动",
      dRisk: "风控校验结果",
      dApprover: "审批与流转状态",
      portAdjLbl: "港口",
      cifAdjLbl: "CIF 海运"
    },
    en: {
      comm: { cpo: "CPO Crude Palm Oil", pome: "POME Oil", pfad: "PFAD Palm Fatty Acid", uco: "UCO Used Cooking Oil", pk: "PK Palm Kernel" },
      port: { dumai: "Dumai Port", belawan: "Belawan Port", balikpapan: "Balikpapan Port", gresik: "Gresik Port" },
      qty:  { "500": "500 t", "1500": "1,500 t", "3000": "3,000 t" },
      freq: { spot: "Single Spot Cargo", monthly: "Monthly Rolling", annual: "Annual Framework" },
      statusMatched: "Traded",
      statusWdShort: "WD",
      statusWdNote: "WD Highest Bid",
      dateBadgeLatest: "Closing Basis · 2026-12-12",
      dateBadgeHist: function (d) { return "Inspecting · " + d + " Close"; },
      netbackLbl: "GAPKI / Offshore Netback",
      ledgerCountFmt: function (n) { return n + " Daily Closing Records"; },
      chartAria: "30-day and 90-day daily closing comparison chart for KPBN, Main Port FOB, and GAPKI netback",
      appliedPrefix: "Historical Close Risk Audit:",
      appliedClear: "Reset to Latest (2026-12-12)",
      pubLabel: "Public Market Reference Range",
      pubNotice: "Public market reference range only, excluding internal floor costs; contact our WhatsApp advisor below for formal quotations",
      pubCif: "Includes simulated sea freight +$28/t",
      pubFob: "FOB loading benchmark basis",
      floorNoteBase: "Sum of 4 simulated dimensions · Adjust by $5/t with −/+",
      floorNoteAdj: "Includes port & sea freight adjustment: ",
      bannerOkTitle: "Risk Checks Passed · All 4 defense lines clear, differentiated quoting enabled",
      bannerOkSub: "Floor cost sits below external anchor, margin spread exceeds the $25/t redline, and 24h swing stays within $35/t.",
      bannerLockTitle: "Quoting Locked · External Output Blocked",
      bannerReview: "Routed to Management review",
      reasonAnchor: "Spot anchor inversion alert (floor cost exceeds external market benchmark)",
      reasonValve: "Dynamic profit redline breached (margin spread below $25/t)",
      reasonBreaker: "24h volatility swing exceeded $35/t circuit breaker threshold",
      chkAnchorName: "① Spot Anchor Check",
      chkValveName: "② Dynamic Profit Valve",
      chkBreakerName: "③ 24h Volatility Breaker",
      chkSnapName: "④ Audit Snapshot Trail",
      pillAnchorOk: "Normal",
      pillAnchorBad: "Inverted · Blocked",
      pillValveOk: "Clear",
      pillValveBad: "Below Redline · Locked",
      pillBreakerOk: "Steady",
      pillBreakerBad: "Tripped · Management Review",
      pillSnapOk: "Auditable",
      descAnchorOk: function (fl, an, nb) { return "Floor $" + fl + "/t ≤ market anchor $" + an + "/t (netback $" + nb + "/t)"; },
      descAnchorBad: function (fl, an, diff) { return "Floor $" + fl + "/t exceeds anchor $" + an + "/t (inverted by $" + diff + "/t); quoting blocked"; },
      descValveOk: function (sp) { return "Current spread " + fmtSigned(sp) + "/t ≥ $25/t profit redline"; },
      descValveBad: function (sp) { return "Current spread " + fmtSigned(sp) + "/t is below $25/t redline; quoting locked"; },
      descBreakerOk: function (sw) { return "24h swing ±$" + sw + "/t ≤ $35/t breaker threshold"; },
      descBreakerBad: function (sw) { return "24h swing ±$" + sw + "/t exceeds $35/t threshold; locked for Management review"; },
      descSnap: function (n) { return n + " frozen snapshots · full parameter audit trail"; },
      quoteRec: "Suggested External Quote",
      quoteBlocked: "Quote Locked (Risk Control Block)",
      quoteFormula: "Live floor cost + target margin spread",
      quoteBlockedSub: "Risk line triggered · Management review required",
      quoteMargin: "Est. Gross Margin per Ton",
      quoteAnchor: "External Market Anchor",
      btnGenOk: "📄 Generate Differentiated Quote & Freeze Snapshot",
      btnGenLock: "🔒 Quoting Locked · Management Review Required",
      snapStatusOk: "Passed · Frozen",
      snapApproverOk: "Auto-cleared by Risk Rules (Sim)",
      snapDetailTitle: "Frozen Parameter Audit Card",
      dTs: "Timestamp",
      dSpec: "Trade Terms",
      dDims: "4D Cost Breakdown (USD/t)",
      dFloor: "Calculated Floor Cost",
      dAnchor: "External Market Anchor",
      dQuote: "Frozen External Quote",
      dSpread: "Margin Spread",
      dSwing: "24h Measured Swing",
      dRisk: "Risk Check Result",
      dApprover: "Approval & Routing",
      portAdjLbl: "Port",
      cifAdjLbl: "CIF freight"
    },
    id: {
      comm: { cpo: "CPO Minyak Sawit Mentah", pome: "Minyak POME", pfad: "PFAD Asam Lemak Sawit", uco: "UCO Minyak Jelantah", pk: "PK Inti Sawit" },
      port: { dumai: "Pelabuhan Dumai", belawan: "Pelabuhan Belawan", balikpapan: "Pelabuhan Balikpapan", gresik: "Pelabuhan Gresik" },
      qty:  { "500": "500 t", "1500": "1,500 t", "3000": "3,000 t" },
      freq: { spot: "Spot Pesanan Tunggal", monthly: "Bulanan Bergulir", annual: "Kontrak Tahunan" },
      statusMatched: "Terjadi",
      statusWdShort: "WD",
      statusWdNote: "WD Penawaran Tertinggi",
      dateBadgeLatest: "Basis Penutupan · 2026-12-12",
      dateBadgeHist: function (d) { return "Meninjau · Penutupan " + d; },
      netbackLbl: "Acuan GAPKI / Netback",
      ledgerCountFmt: function (n) { return n + " Catatan Penutupan Harian"; },
      chartAria: "Grafik perbandingan penutupan harian 30 hari dan 90 hari untuk KPBN, FOB Utama, dan netback GAPKI",
      appliedPrefix: "Audit Risiko Penutupan Historis:",
      appliedClear: "Kembali ke Hari Ini (2026-12-12)",
      pubLabel: "Kisaran Referensi Pasar Publik",
      pubNotice: "Hanya kisaran referensi pasar publik tanpa harga dasar internal; hubungi penasihat WhatsApp di bawah untuk penawaran resmi",
      pubCif: "Termasuk simulasi ongkos kapal +$28/t",
      pubFob: "Acuan muat FOB pelabuhan",
      floorNoteBase: "Total 4 dimensi biaya simulasi · Ubah $5/t dengan tombol −/+",
      floorNoteAdj: "Termasuk penyesuaian pelabuhan & kapal: ",
      bannerOkTitle: "Validasi Risiko Lolos · 4 lini pertahanan normal, pembuatan penawaran aktif",
      bannerOkSub: "Biaya dasar di bawah jangkar pasar, margin melampaui batas $25/t, dan fluktuasi 24 jam berada di bawah ambang $35/t.",
      bannerLockTitle: "Hak Penawaran Dikunci · Keluaran Eksternal Diblokir",
      bannerReview: "Diteruskan ke Tinjauan manajemen",
      reasonAnchor: "Peringatan inversi jangkar spot (biaya dasar melampaui acuan pasar)",
      reasonValve: "Margin di bawah batas minimum ($25/t)",
      reasonBreaker: "Fluktuasi 24 jam melebihi ambang pemutus $35/t",
      chkAnchorName: "① Validasi Jangkar Spot",
      chkValveName: "② Katup Batas Margin",
      chkBreakerName: "③ Pemutus Volatilitas 24 Jam",
      chkSnapName: "④ Jejak Cuplikan Historis",
      pillAnchorOk: "Normal",
      pillAnchorBad: "Inversi · Diblokir",
      pillValveOk: "Terpenuhi",
      pillValveBad: "Di Bawah Batas · Dikunci",
      pillBreakerOk: "Stabil",
      pillBreakerBad: "Memutus · Tinjauan Manajemen",
      pillSnapOk: "Dapat Diaudit",
      descAnchorOk: function (fl, an, nb) { return "Dasar $" + fl + "/t ≤ acuan pasar $" + an + "/t (netback $" + nb + "/t)"; },
      descAnchorBad: function (fl, an, diff) { return "Dasar $" + fl + "/t melampaui acuan $" + an + "/t (inversi $" + diff + "/t); penawaran diblokir"; },
      descValveOk: function (sp) { return "Margin " + fmtSigned(sp) + "/t ≥ batas minimum $25/t"; },
      descValveBad: function (sp) { return "Margin " + fmtSigned(sp) + "/t di bawah batas $25/t; hak penawaran dikunci"; },
      descBreakerOk: function (sw) { return "Fluktuasi 24 jam ±$" + sw + "/t ≤ ambang $35/t"; },
      descBreakerBad: function (sw) { return "Fluktuasi 24 jam ±$" + sw + "/t melampaui $35/t; dikunci untuk Tinjauan manajemen"; },
      descSnap: function (n) { return n + " cuplikan dibekukan · siap diaudit per transaksi"; },
      quoteRec: "Saran Penawaran Eksternal",
      quoteBlocked: "Penawaran Dikunci (Kontrol Risiko)",
      quoteFormula: "Harga dasar internal + ruang margin wajar",
      quoteBlockedSub: "Lini risiko aktif · Perlu Tinjauan manajemen",
      quoteMargin: "Estimasi Margin per Ton",
      quoteAnchor: "Jangkar Pasar Eksternal",
      btnGenOk: "📄 Buat Penawaran & Bekukan Cuplikan",
      btnGenLock: "🔒 Terkunci · Perlu Tinjauan Manajemen",
      snapStatusOk: "Lolos · Dibekukan",
      snapApproverOk: "Disetujui Otomatis Aturan Risiko (Simulasi)",
      snapDetailTitle: "Kartu Audit Parameter Beku",
      dTs: "Waktu Cuplikan",
      dSpec: "Spesifikasi Transaksi",
      dDims: "Rincian Biaya 4 Dimensi (USD/t)",
      dFloor: "Harga Dasar Terhitung",
      dAnchor: "Jangkar Pasar Eksternal",
      dQuote: "Penawaran Eksternal Beku",
      dSpread: "Ruang Margin per Ton",
      dSwing: "Fluktuasi 24 Jam",
      dRisk: "Hasil Validasi Risiko",
      dApprover: "Status Persetujuan",
      portAdjLbl: "Pelabuhan",
      cifAdjLbl: "Kapal CIF"
    }
  };

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtNum(n) {
    var neg = n < 0;
    var s = String(Math.abs(Math.round(n)));
    var out = "";
    var count = 0;
    for (var i = s.length - 1; i >= 0; i--) {
      out = s.charAt(i) + out;
      count += 1;
      if (count === 3 && i > 0) {
        out = "," + out;
        count = 0;
      }
    }
    return (neg ? "-" : "") + out;
  }

  function fmtUsd2(v) {
    var n = Math.round(Number(v) * 100);
    var neg = n < 0;
    var abs = Math.abs(n);
    var whole = Math.floor(abs / 100);
    var frac = abs - whole * 100;
    var fracStr = frac < 10 ? "0" + frac : String(frac);
    return (neg ? "-" : "") + fmtNum(whole) + "." + fracStr;
  }

  function fmtUsdCompact(v) {
    var num = Number(v);
    if (Math.abs(num - Math.round(num)) < 0.005) {
      return fmtNum(Math.round(num));
    }
    return fmtUsd2(num);
  }

  function fmtSigned(n) {
    var v = Math.round(n);
    if (v > 0) return "+$" + fmtNum(v);
    if (v < 0) return "-$" + fmtNum(Math.abs(v));
    return "$0";
  }

  function fmtSignedIdr(n) {
    var v = Math.round(n);
    if (v > 0) return "+IDR " + fmtNum(v) + "/kg";
    if (v < 0) return "-IDR " + fmtNum(Math.abs(v)) + "/kg";
    return "IDR 0/kg";
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function pad3(n) {
    if (n < 10) return "00" + n;
    if (n < 100) return "0" + n;
    return String(n);
  }

  function defaultSnapshots() {
    return [
      {
        id: "SNAP-20261212-003",
        ts: "2026-12-12 09:40 WIB",
        commodity: "cpo",
        port: "dumai",
        term: "FOB",
        qty: "1500",
        freq: "monthly",
        costs: [620, 95, 75, 52],
        portDelta: 0,
        cifFreight: 0,
        floor: 842,
        anchor: 896,
        netback: 891,
        quote: 888,
        spread: 46,
        swing: 14
      },
      {
        id: "SNAP-20261211-002",
        ts: "2026-12-11 16:15 WIB",
        commodity: "pfad",
        port: "belawan",
        term: "CIF",
        qty: "1500",
        freq: "monthly",
        costs: [565, 90, 74, 51],
        portDelta: 4,
        cifFreight: 28,
        floor: 812,
        anchor: 867,
        netback: 862,
        quote: 859,
        spread: 47,
        swing: 16
      },
      {
        id: "SNAP-20261210-001",
        ts: "2026-12-10 14:22 WIB",
        commodity: "pome",
        port: "balikpapan",
        term: "FOB",
        qty: "3000",
        freq: "annual",
        costs: [515, 88, 72, 49],
        portDelta: 8,
        cifFreight: 0,
        floor: 732,
        anchor: 786,
        netback: 780,
        quote: 769,
        spread: 37,
        swing: 12
      }
    ];
  }

  function bindBoard(board) {
    if (!board || board.dataset.pricingBound === "1") return;
    board.dataset.pricingBound = "1";

    var lang = board.getAttribute("data-lang") || "en";
    var t = I18N[lang] || I18N.en;

    var state = {
      chartRange: 30,
      seriesMode: "both",
      pinnedIdx: 29,
      hoverIdx: null,
      appliedDay: null,
      commodity: "cpo",
      port: "dumai",
      term: "FOB",
      qty: "1500",
      freq: "monthly",
      marginAdj: 0,
      costs: COMMODITIES.cpo.costs.slice(),
      swing24h: 14,
      preset: "normal",
      snapshots: defaultSnapshots(),
      selectedSnapId: "SNAP-20261212-003",
      seq: 3
    };

    // Elements: View Switcher
    var viewBtns = board.querySelectorAll("[data-pricing-view]");
    var viewPanels = board.querySelectorAll("[data-pricing-panel]");

    // Elements: View 1 Daily Closing Traceability
    var boardDateBadge = board.querySelector("[data-board-date-badge]");
    var marketCards = board.querySelectorAll("[data-market-card]");
    var rangeBtns = board.querySelectorAll("[data-chart-range]");
    var seriesBtns = board.querySelectorAll("[data-series-mode]");
    var svgHost = board.querySelector("[data-chart-svg-host]");
    var inspDateEl = board.querySelector("[data-insp-date]");
    var inspKpbnEl = board.querySelector("[data-insp-kpbn]");
    var inspFobEl = board.querySelector("[data-insp-fob]");
    var inspNetbackEl = board.querySelector("[data-insp-netback]");
    var inspHrEl = board.querySelector("[data-insp-hr]");
    var applyDayBtn = board.querySelector("[data-apply-day-to-quote]");
    var dayPrevBtn = board.querySelector("[data-day-prev]");
    var dayNextBtn = board.querySelector("[data-day-next]");
    var dayLatestBtn = board.querySelector("[data-day-latest]");
    var daySlider = board.querySelector("[data-day-slider]");
    var ledgerCountEl = board.querySelector("[data-ledger-count]");
    var ledgerWrap = board.querySelector("[data-daily-ledger-wrap]");
    var ledgerTbody = board.querySelector("[data-daily-ledger-tbody]");

    // Elements: Public Estimator
    var pubComm = board.querySelector("[data-pub-commodity]");
    var pubPort = board.querySelector("[data-pub-port]");
    var pubTerm = board.querySelector("[data-pub-term]");
    var pubQty = board.querySelector("[data-pub-qty]");
    var pubRes = board.querySelector("[data-pub-result]");

    // Elements: Internal Risk Cockpit
    var appliedDayBar = board.querySelector("[data-int-applied-day]");
    var presetBtns = board.querySelectorAll("[data-risk-preset]");
    var bannerEl = board.querySelector("[data-risk-banner]");
    var stepBtns = board.querySelectorAll("[data-cost-step]");
    var floorEl = board.querySelector("[data-int-floor]");
    var floorNoteEl = board.querySelector("[data-int-floor-note]");
    var chkAnchor = board.querySelector("[data-check-anchor]");
    var chkValve = board.querySelector("[data-check-valve]");
    var chkBreaker = board.querySelector("[data-check-breaker]");
    var chkSnap = board.querySelector("[data-check-snap]");

    var intComm = board.querySelector("[data-int-commodity]");
    var intQty = board.querySelector("[data-int-qty]");
    var intPort = board.querySelector("[data-int-port]");
    var intFreq = board.querySelector("[data-int-freq]");
    var intTerm = board.querySelector("[data-int-term]");
    var intMarginAdj = board.querySelector("[data-int-margin-adj]");
    var intMarginVal = board.querySelector("[data-int-margin-val]");
    var intQuoteCard = board.querySelector("[data-int-quote-card]");
    var genBtn = board.querySelector("[data-gen-quote]");

    var snapTbody = board.querySelector("[data-snap-tbody]");
    var snapDetail = board.querySelector("[data-snap-detail]");

    function setActiveView(target) {
      for (var i = 0; i < viewBtns.length; i++) {
        var b = viewBtns[i];
        var active = b.getAttribute("data-pricing-view") === target;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      }
      for (var j = 0; j < viewPanels.length; j++) {
        var p = viewPanels[j];
        var show = p.getAttribute("data-pricing-panel") === target;
        p.classList.toggle("is-active", show);
        p.hidden = !show;
      }
      window.dispatchEvent(new Event("resize"));
    }

    for (var vi = 0; vi < viewBtns.length; vi++) {
      viewBtns[vi].addEventListener("click", function () {
        setActiveView(this.getAttribute("data-pricing-view"));
      });
    }

    function getActiveSlice() {
      if (state.chartRange >= 90) return DAILY_90;
      return DAILY_90.slice(DAILY_90.length - 30);
    }

    function getDisplayIdx(slice) {
      var idx = state.hoverIdx !== null ? state.hoverIdx : state.pinnedIdx;
      if (idx < 0) idx = 0;
      if (idx >= slice.length) idx = slice.length - 1;
      return idx;
    }

    function buildChartSvgHtml(slice, activeIdx) {
      var n = slice.length;
      if (!n) return "";
      var x0 = 56;
      var x1 = 582;
      var y0 = 26;
      var y1 = 208;
      var pw = x1 - x0;
      var ph = y1 - y0;
      var stepX = pw / Math.max(1, n - 1);

      var kMin = n <= 35 ? 13500 : 13400;
      var kMax = n <= 35 ? 14600 : 16000;
      var kTicks = n <= 35 ? [14600, 14380, 14160, 13940, 13720, 13500] : [16000, 15480, 14960, 14440, 13920, 13400];
      var uMin = n <= 35 ? 830 : 820;
      var uMax = n <= 35 ? 925 : 1020;
      var uTicks = n <= 35 ? [925, 906, 887, 868, 849, 830] : [1020, 980, 940, 900, 860, 820];
      var xIdxs = n <= 35 ? [0, 6, 12, 18, 24, n - 1] : [0, 15, 30, 45, 60, 75, n - 1];

      function mapX(i) {
        return Math.round((x0 + i * stepX) * 10) / 10;
      }
      function mapYk(v) {
        return Math.round((y0 + (kMax - v) * (ph / (kMax - kMin))) * 10) / 10;
      }
      function mapYu(v) {
        return Math.round((y0 + (uMax - v) * (ph / (uMax - uMin))) * 10) / 10;
      }

      var showKpbn = state.seriesMode === "both" || state.seriesMode === "kpbn";
      var showUsd = state.seriesMode === "both" || state.seriesMode === "usd";
      var uid = "pricing-grad-" + lang + "-" + n;

      var grid = "";
      for (var gi = 0; gi < kTicks.length; gi++) {
        var kt = kTicks[gi];
        var ut = uTicks[gi];
        var yy = mapYk(kt);
        grid += '<line x1="' + x0 + '" y1="' + yy + '" x2="' + x1 + '" y2="' + yy + '" stroke="#D7E2EC" stroke-width="1" stroke-dasharray="4 4"/>';
        if (showKpbn) {
          grid += '<text x="50" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" fill="#0E6EC0" font-size="9.5" font-family="ui-monospace, monospace">' + fmtNum(kt) + "</text>";
        }
        if (showUsd) {
          grid += '<text x="588" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="start" fill="#15803D" font-size="9.5" font-family="ui-monospace, monospace">$' + fmtNum(ut) + "</text>";
        }
      }

      var axisTitles = "";
      if (showKpbn) {
        axisTitles += '<text x="56" y="15" text-anchor="start" fill="#0E6EC0" font-size="9.5" font-weight="700" font-family="ui-monospace, monospace">KPBN (IDR/kg)</text>';
      }
      if (showUsd) {
        axisTitles += '<text x="582" y="15" text-anchor="end" fill="#15803D" font-size="9.5" font-weight="700" font-family="ui-monospace, monospace">FOB / GAPKI (USD/t)</text>';
      }

      var xLabels = "";
      var seenX = {};
      for (var xi = 0; xi < xIdxs.length; xi++) {
        var xIdx = xIdxs[xi];
        if (xIdx >= 0 && xIdx < n && !seenX[xIdx]) {
          seenX[xIdx] = true;
          xLabels += '<text x="' + mapX(xIdx) + '" y="227" text-anchor="middle" fill="#586B7E" font-size="9.8" font-family="ui-monospace, monospace">' + escHtml(slice[xIdx].date.slice(5)) + "</text>";
        }
      }

      var kPts = [];
      var fPts = [];
      var nPts = [];
      var kPoly = [];
      var fPoly = [];
      var nPoly = [];
      for (var i = 0; i < n; i++) {
        var px = mapX(i);
        var pyk = mapYk(slice[i].kpbn_idr);
        var pyf = mapYu(slice[i].fob_usd);
        var pyn = mapYu(slice[i].netback_usd);
        kPts.push([px, pyk]);
        fPts.push([px, pyf]);
        nPts.push([px, pyn]);
        kPoly.push(px + "," + pyk);
        fPoly.push(px + "," + pyf);
        nPoly.push(px + "," + pyn);
      }

      var dotR = n <= 35 ? "2.9" : "1.7";
      var dotRSm = n <= 35 ? "2.4" : "1.4";
      var seriesSvg = "";
      if (showKpbn) {
        var kArea = x0.toFixed(1) + "," + y1.toFixed(1) + " " + kPoly.join(" ") + " " + x1.toFixed(1) + "," + y1.toFixed(1);
        var kDots = "";
        for (var ki = 0; ki < kPts.length; ki++) {
          kDots += '<circle cx="' + kPts[ki][0] + '" cy="' + kPts[ki][1] + '" r="' + dotR + '" fill="#FFFFFF" stroke="#0E8BE8" stroke-width="1.6" pointer-events="none"/>';
        }
        seriesSvg += '<polygon fill="url(#' + escHtml(uid) + ')" points="' + kArea + '" pointer-events="none"/>';
        seriesSvg += '<polyline fill="none" stroke="#0E8BE8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="' + kPoly.join(" ") + '" pointer-events="none"/>';
        seriesSvg += kDots;
      }
      if (showUsd) {
        var fDots = "";
        for (var fi = 0; fi < fPts.length; fi++) {
          fDots += '<circle cx="' + fPts[fi][0] + '" cy="' + fPts[fi][1] + '" r="' + dotRSm + '" fill="#FFFFFF" stroke="#16A34A" stroke-width="1.5" pointer-events="none"/>';
        }
        seriesSvg += '<polyline fill="none" stroke="#14B8A6" stroke-width="1.8" stroke-dasharray="5 3" stroke-linecap="round" stroke-linejoin="round" points="' + nPoly.join(" ") + '" pointer-events="none"/>';
        seriesSvg += '<polyline fill="none" stroke="#16A34A" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" points="' + fPoly.join(" ") + '" pointer-events="none"/>';
        seriesSvg += fDots;
      }

      var ax = mapX(activeIdx);
      var activeSvg = '<line data-chart-crosshair x1="' + ax + '" y1="' + y0 + '" x2="' + ax + '" y2="' + y1 + '" stroke="#0D2238" stroke-width="1.3" stroke-dasharray="3 3" pointer-events="none"/>';
      if (showKpbn) {
        activeSvg += '<circle data-chart-active-kpbn cx="' + ax + '" cy="' + kPts[activeIdx][1] + '" r="5.2" fill="#0E8BE8" stroke="#FFFFFF" stroke-width="2" pointer-events="none"/>';
      }
      if (showUsd) {
        activeSvg += '<circle data-chart-active-fob cx="' + ax + '" cy="' + fPts[activeIdx][1] + '" r="4.6" fill="#16A34A" stroke="#FFFFFF" stroke-width="1.8" pointer-events="none"/>';
        activeSvg += '<circle data-chart-active-netback cx="' + ax + '" cy="' + nPts[activeIdx][1] + '" r="4.1" fill="#14B8A6" stroke="#FFFFFF" stroke-width="1.6" pointer-events="none"/>';
      }

      var pillX = Math.max(x0 + 24, Math.min(x1 - 24, ax));
      activeSvg += '<rect x="' + (pillX - 23).toFixed(1) + '" y="232" width="46" height="15" rx="4" fill="#0D2238" pointer-events="none"/>';
      activeSvg += '<text x="' + pillX.toFixed(1) + '" y="242.5" text-anchor="middle" fill="#8BE053" font-size="9.2" font-weight="700" font-family="ui-monospace, monospace" pointer-events="none">' + escHtml(slice[activeIdx].date.slice(5)) + "</text>";

      var sliceW = pw / n;
      var slicesSvg = "";
      for (var si = 0; si < n; si++) {
        var cx = mapX(si);
        var sx = Math.max(x0, cx - sliceW / 2);
        var sw = Math.max(2, Math.min(x1, cx + sliceW / 2) - sx);
        slicesSvg += '<rect class="pricing-day-slice" data-day-idx="' + si + '" data-date="' + escHtml(slice[si].date) + '" x="' + sx.toFixed(1) + '" y="' + y0 + '" width="' + sw.toFixed(1) + '" height="' + ph + '"/>';
      }

      return (
        '<svg class="pricing-chart-svg" data-daily-svg viewBox="0 0 640 250" role="img" aria-label="' + escHtml(t.chartAria) + '">' +
        "<defs>" +
        '<linearGradient id="' + escHtml(uid) + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#0E8BE8" stop-opacity="0.20"/>' +
        '<stop offset="1" stop-color="#0E8BE8" stop-opacity="0.01"/>' +
        "</linearGradient>" +
        "</defs>" +
        '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" rx="6" fill="#F8FBFE"/>' +
        axisTitles +
        grid +
        '<line x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#94A3B8" stroke-width="1.2"/>' +
        seriesSvg +
        activeSvg +
        xLabels +
        slicesSvg +
        "</svg>"
      );
    }

    function updateCardsAndInspector(day) {
      if (!day) return;
      var statusNote = day.kpbn_status === "成交" ? t.statusMatched : t.statusWdNote;
      var statusShort = day.kpbn_status === "成交" ? t.statusMatched : t.statusWdShort;
      var isLatest = day.date === DAILY_90[DAILY_90.length - 1].date;

      if (boardDateBadge) {
        boardDateBadge.textContent = isLatest ? t.dateBadgeLatest : t.dateBadgeHist(day.date);
      }

      if (inspDateEl) inspDateEl.textContent = day.date;
      if (inspKpbnEl) {
        inspKpbnEl.textContent = "IDR " + fmtNum(day.kpbn_idr) + " / kg (" + fmtSignedIdr(day.kpbn_delta) + " · " + statusNote + ")";
      }
      if (inspFobEl) inspFobEl.textContent = "USD " + fmtUsd2(day.fob_usd) + " / t";
      if (inspNetbackEl) inspNetbackEl.textContent = "USD " + fmtUsd2(day.netback_usd) + " / t";
      if (inspHrEl) {
        inspHrEl.textContent = "HR $" + fmtUsd2(day.hr_usd) + "/t · BK $" + Math.round(day.bk_usd) + " + PE $" + fmtUsd2(day.pe_usd);
      }

      // Sync top 4 market cards
      var kpbnTone = day.kpbn_delta > 0 ? "up" : (day.kpbn_delta < 0 ? "down" : "steady");
      var cardDefs = [
        { val: "IDR " + fmtNum(day.kpbn_idr) + " / kg", delta: fmtSignedIdr(day.kpbn_delta) + " · " + statusShort, tone: kpbnTone },
        { val: "USD " + fmtUsdCompact(day.fob_usd) + " / t", delta: "Dumai / Belawan · " + day.date, tone: "band" },
        { val: "USD " + fmtUsd2(day.hr_usd) + " / t", delta: "BK $" + Math.round(day.bk_usd) + " + PE $" + fmtUsd2(day.pe_usd) + " · " + day.date.slice(0, 7), tone: "steady" },
        { val: "USD " + fmtUsdCompact(day.gapki_usd) + " / t", delta: t.netbackLbl + " · " + day.date, tone: "up" }
      ];
      for (var ci = 0; ci < marketCards.length && ci < cardDefs.length; ci++) {
        var card = marketCards[ci];
        var def = cardDefs[ci];
        card.classList.remove("pricing-market-card--up", "pricing-market-card--down", "pricing-market-card--steady", "pricing-market-card--band");
        card.classList.add("pricing-market-card--" + def.tone);
        var valEl = card.querySelector("[data-card-val]");
        var delEl = card.querySelector("[data-card-delta]");
        if (valEl) valEl.textContent = def.val;
        if (delEl) delEl.textContent = def.delta;
      }
    }

    function renderLedgerTable(slice, activeIdx) {
      if (!ledgerTbody) return;
      if (ledgerCountEl) ledgerCountEl.textContent = t.ledgerCountFmt(slice.length);
      var rowsHtml = "";
      for (var ri = slice.length - 1; ri >= 0; ri--) {
        var r = slice[ri];
        var isSel = ri === activeIdx;
        var d = r.kpbn_delta;
        var dCls = d > 0 ? "daily-ledger-delta--up" : (d < 0 ? "daily-ledger-delta--down" : "daily-ledger-delta--flat");
        var dTxt = d > 0 ? "+" + fmtNum(d) : (d < 0 ? "-" + fmtNum(Math.abs(d)) : "0");
        var stCls = r.kpbn_status === "成交" ? "daily-ledger-badge-ok" : "daily-ledger-badge-wd";
        var stLbl = r.kpbn_status === "成交" ? t.statusMatched : t.statusWdShort;
        rowsHtml +=
          '<tr class="pricing-snap-row' + (isSel ? " is-selected" : "") + '" data-ledger-row data-day-idx="' + ri + '" data-date="' + escHtml(r.date) + '" tabindex="0"' + (isSel ? ' aria-current="true"' : "") + ">" +
          '<td class="pricing-snap-code">' + escHtml(r.date) + "</td>" +
          '<td class="daily-ledger-num">IDR ' + fmtNum(r.kpbn_idr) + "</td>" +
          '<td class="' + dCls + '">' + escHtml(dTxt) + "</td>" +
          '<td><span class="' + stCls + '">' + escHtml(stLbl) + "</span></td>" +
          '<td class="daily-ledger-num">USD ' + fmtUsd2(r.fob_usd) + "</td>" +
          '<td class="daily-ledger-num">USD ' + fmtUsd2(r.gapki_usd) + "</td>" +
          '<td class="daily-ledger-num">USD ' + fmtUsd2(r.hr_usd) + "</td>" +
          "</tr>";
      }
      ledgerTbody.innerHTML = rowsHtml;
    }

    function updateLedgerHighlight(activeIdx, scrollWrap) {
      if (!ledgerTbody) return;
      var rows = ledgerTbody.querySelectorAll("[data-ledger-row]");
      var activeRow = null;
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var idx = parseInt(row.getAttribute("data-day-idx"), 10);
        var isSel = idx === activeIdx;
        row.classList.toggle("is-selected", isSel);
        if (isSel) {
          row.setAttribute("aria-current", "true");
          activeRow = row;
        } else {
          row.removeAttribute("aria-current");
        }
      }
      if (scrollWrap && activeRow && ledgerWrap) {
        var wrapTop = ledgerWrap.scrollTop;
        var wrapH = ledgerWrap.clientHeight;
        var rowTop = activeRow.offsetTop;
        var rowH = activeRow.offsetHeight;
        if (rowTop < wrapTop + 32) {
          ledgerWrap.scrollTop = Math.max(0, rowTop - 34);
        } else if (rowTop + rowH > wrapTop + wrapH) {
          ledgerWrap.scrollTop = rowTop + rowH - wrapH + 8;
        }
      }
    }

    function updateToolbarButtons() {
      for (var ri = 0; ri < rangeBtns.length; ri++) {
        var rb = rangeBtns[ri];
        var rVal = parseInt(rb.getAttribute("data-chart-range"), 10);
        var act = rVal === state.chartRange;
        rb.classList.toggle("is-active", act);
        rb.setAttribute("aria-pressed", act ? "true" : "false");
      }
      for (var si = 0; si < seriesBtns.length; si++) {
        var sb = seriesBtns[si];
        var sVal = sb.getAttribute("data-series-mode");
        var sAct = sVal === state.seriesMode;
        sb.classList.toggle("is-active", sAct);
        sb.setAttribute("aria-pressed", sAct ? "true" : "false");
      }
    }

    function updateScrubber(slice) {
      if (daySlider) {
        daySlider.min = "0";
        daySlider.max = String(slice.length - 1);
        daySlider.value = String(state.pinnedIdx);
      }
      if (dayPrevBtn) dayPrevBtn.disabled = state.pinnedIdx <= 0;
      if (dayNextBtn) dayNextBtn.disabled = state.pinnedIdx >= slice.length - 1;
      if (dayLatestBtn) {
        dayLatestBtn.classList.toggle("is-at-latest", state.pinnedIdx === slice.length - 1);
      }
    }

    function renderDailyVisuals(rebuildLedger, scrollWrap) {
      var slice = getActiveSlice();
      if (state.pinnedIdx < 0) state.pinnedIdx = 0;
      if (state.pinnedIdx >= slice.length) state.pinnedIdx = slice.length - 1;
      var dispIdx = getDisplayIdx(slice);

      updateToolbarButtons();
      if (svgHost) {
        svgHost.innerHTML = buildChartSvgHtml(slice, dispIdx);
      }
      updateCardsAndInspector(slice[dispIdx]);
      updateScrubber(slice);
      if (rebuildLedger) {
        renderLedgerTable(slice, dispIdx);
      } else {
        updateLedgerHighlight(dispIdx, !!scrollWrap);
      }
    }

    function pinDayIndex(idx, scrollLedger) {
      var slice = getActiveSlice();
      if (idx < 0) idx = 0;
      if (idx >= slice.length) idx = slice.length - 1;
      state.pinnedIdx = idx;
      state.hoverIdx = null;
      renderDailyVisuals(false, scrollLedger);
    }

    for (var rbi = 0; rbi < rangeBtns.length; rbi++) {
      rangeBtns[rbi].addEventListener("click", function () {
        var nextRange = parseInt(this.getAttribute("data-chart-range"), 10) || 30;
        if (nextRange === state.chartRange) return;
        var prevSlice = getActiveSlice();
        var prevDate = prevSlice[state.pinnedIdx] ? prevSlice[state.pinnedIdx].date : DAILY_90[DAILY_90.length - 1].date;
        state.chartRange = nextRange;
        state.hoverIdx = null;
        var nextSlice = getActiveSlice();
        var matched = -1;
        for (var k = 0; k < nextSlice.length; k++) {
          if (nextSlice[k].date === prevDate) {
            matched = k;
            break;
          }
        }
        state.pinnedIdx = matched >= 0 ? matched : nextSlice.length - 1;
        renderDailyVisuals(true, true);
      });
    }

    for (var sbi = 0; sbi < seriesBtns.length; sbi++) {
      seriesBtns[sbi].addEventListener("click", function () {
        var nextMode = this.getAttribute("data-series-mode") || "both";
        if (nextMode === state.seriesMode) return;
        state.seriesMode = nextMode;
        renderDailyVisuals(false, false);
      });
    }

    if (svgHost) {
      svgHost.addEventListener("click", function (ev) {
        var sliceEl = ev.target && ev.target.closest ? ev.target.closest("[data-day-idx]") : null;
        if (sliceEl) {
          var idx = parseInt(sliceEl.getAttribute("data-day-idx"), 10);
          if (!isNaN(idx)) pinDayIndex(idx, true);
          return;
        }
        var svgEl = svgHost.querySelector("[data-daily-svg]");
        if (svgEl) {
          var rect = svgEl.getBoundingClientRect();
          if (rect.width > 0) {
            var vbX = ((ev.clientX - rect.left) / rect.width) * 640;
            var slice = getActiveSlice();
            var rawIdx = Math.round(((vbX - 56) / (582 - 56)) * Math.max(1, slice.length - 1));
            pinDayIndex(rawIdx, true);
          }
        }
      });

      svgHost.addEventListener("pointermove", function (ev) {
        var slice = getActiveSlice();
        var idx = null;
        var sliceEl = ev.target && ev.target.closest ? ev.target.closest("[data-day-idx]") : null;
        if (sliceEl) {
          idx = parseInt(sliceEl.getAttribute("data-day-idx"), 10);
        } else {
          var svgEl = svgHost.querySelector("[data-daily-svg]");
          if (svgEl) {
            var rect = svgEl.getBoundingClientRect();
            if (rect.width > 0) {
              var vbX = ((ev.clientX - rect.left) / rect.width) * 640;
              if (vbX >= 50 && vbX <= 590) {
                idx = Math.round(((vbX - 56) / (582 - 56)) * Math.max(1, slice.length - 1));
              }
            }
          }
        }
        if (idx !== null && !isNaN(idx)) {
          if (idx < 0) idx = 0;
          if (idx >= slice.length) idx = slice.length - 1;
          if (state.hoverIdx !== idx) {
            state.hoverIdx = idx;
            renderDailyVisuals(false, false);
          }
        }
      });

      svgHost.addEventListener("mouseleave", function () {
        if (state.hoverIdx !== null) {
          state.hoverIdx = null;
          renderDailyVisuals(false, false);
        }
      });
    }

    if (dayPrevBtn) {
      dayPrevBtn.addEventListener("click", function () {
        pinDayIndex(state.pinnedIdx - 1, true);
      });
    }
    if (dayNextBtn) {
      dayNextBtn.addEventListener("click", function () {
        pinDayIndex(state.pinnedIdx + 1, true);
      });
    }
    if (dayLatestBtn) {
      dayLatestBtn.addEventListener("click", function () {
        var slice = getActiveSlice();
        pinDayIndex(slice.length - 1, true);
      });
    }
    if (daySlider) {
      daySlider.addEventListener("input", function () {
        var idx = parseInt(this.value, 10);
        if (!isNaN(idx)) pinDayIndex(idx, true);
      });
    }

    if (ledgerTbody) {
      ledgerTbody.addEventListener("click", function (ev) {
        var row = ev.target && ev.target.closest ? ev.target.closest("[data-ledger-row]") : null;
        if (!row) return;
        var idx = parseInt(row.getAttribute("data-day-idx"), 10);
        if (!isNaN(idx)) pinDayIndex(idx, false);
      });
      ledgerTbody.addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        var row = ev.target && ev.target.closest ? ev.target.closest("[data-ledger-row]") : null;
        if (!row) return;
        ev.preventDefault();
        var idx = parseInt(row.getAttribute("data-day-idx"), 10);
        if (!isNaN(idx)) pinDayIndex(idx, false);
      });
    }

    if (applyDayBtn) {
      applyDayBtn.addEventListener("click", function () {
        var slice = getActiveSlice();
        var day = slice[getDisplayIdx(slice)];
        if (!day) return;
        state.appliedDay = day;
        state.commodity = "cpo";
        if (intComm) intComm.value = "cpo";
        state.costs = COMMODITIES.cpo.costs.slice();
        state.marginAdj = 0;
        if (intMarginAdj) intMarginAdj.value = "0";
        state.preset = "custom";
        state.swing24h = day.date === "2026-12-12"
          ? 14
          : Math.max(10, Math.round(Math.abs(day.kpbn_delta) / 16));
        setActiveView("internal");
        renderInternal();
      });
    }

    function updatePublicEstimator() {
      if (!pubRes || !pubComm || !pubPort || !pubTerm || !pubQty) return;
      var ck = pubComm.value;
      var pk = pubPort.value;
      var tk = pubTerm.value;
      var qk = pubQty.value;
      var m = COMMODITIES[ck] || COMMODITIES.cpo;
      var pd = PORTS[pk] || 0;
      var cif = tk === "CIF" ? CIF_FREIGHT : 0;
      var qAdj = QTY_ADJ[qk] || 0;
      var mid = m.anchor + pd + cif + qAdj;
      var lo = mid - m.lo;
      var hi = mid + m.hi;
      var termNote = tk === "CIF" ? t.pubCif : t.pubFob;

      pubRes.innerHTML =
        '<div class="pricing-pub-res-main">' +
        '<span class="pricing-pub-res-kicker">' + escHtml(t.pubLabel) + "</span>" +
        '<strong class="pricing-pub-res-range">USD ' + fmtNum(lo) + " – " + fmtNum(hi) + " / t</strong>" +
        '<span class="pricing-pub-res-meta">' +
        escHtml((t.comm[ck] || ck) + " · " + (t.port[pk] || pk) + " · " + tk + " · " + (t.qty[qk] || qk) + " · " + termNote) +
        "</span>" +
        "</div>" +
        '<div class="pricing-pub-res-note">' + escHtml(t.pubNotice) + "</div>";
    }

    if (pubComm) pubComm.addEventListener("change", updatePublicEstimator);
    if (pubPort) pubPort.addEventListener("change", updatePublicEstimator);
    if (pubTerm) pubTerm.addEventListener("change", updatePublicEstimator);
    if (pubQty) pubQty.addEventListener("change", updatePublicEstimator);

    function computeInternal() {
      var m = COMMODITIES[state.commodity] || COMMODITIES.cpo;
      var pd = PORTS[state.port] || 0;
      var cif = state.term === "CIF" ? CIF_FREIGHT : 0;
      var baseFloor = state.costs[0] + state.costs[1] + state.costs[2] + state.costs[3];
      var effectiveFloor = baseFloor + pd + cif;
      var baseAnchor = (state.commodity === "cpo" && state.appliedDay)
        ? Math.round(state.appliedDay.fob_usd)
        : m.anchor;
      var baseNetback = (state.commodity === "cpo" && state.appliedDay)
        ? Math.round(state.appliedDay.netback_usd)
        : m.netback;
      var marketAnchor = baseAnchor + pd + cif;
      var netbackLine = baseNetback + pd + cif;
      var qAdj = QTY_ADJ[state.qty] || 0;
      var fAdj = FREQ_ADJ[state.freq] || 0;
      var proposedSpread = m.baseMargin + qAdj + fAdj + state.marginAdj;
      var marketGap = marketAnchor - effectiveFloor;
      var effectiveSpread = proposedSpread < marketGap ? proposedSpread : marketGap;
      var suggestedQuote = effectiveFloor + effectiveSpread;

      var anchorBad = effectiveFloor > marketAnchor || effectiveFloor > netbackLine;
      var valveBad = effectiveSpread < REDLINE_MARGIN;
      var breakerBad = state.swing24h > BREAKER_SWING;
      var locked = anchorBad || valveBad || breakerBad;

      return {
        portDelta: pd,
        cifFreight: cif,
        baseFloor: baseFloor,
        floor: effectiveFloor,
        anchor: marketAnchor,
        netback: netbackLine,
        spread: effectiveSpread,
        quote: suggestedQuote,
        swing: state.swing24h,
        anchorBad: anchorBad,
        valveBad: valveBad,
        breakerBad: breakerBad,
        locked: locked
      };
    }

    function setCheckBox(el, name, pill, desc, isBad) {
      if (!el) return;
      el.classList.toggle("is-ok", !isBad);
      el.classList.toggle("is-alert", !!isBad);
      el.innerHTML =
        '<div class="pricing-check-top">' +
        "<strong>" + escHtml(name) + "</strong>" +
        '<span class="pricing-check-pill">' + escHtml(pill) + "</span>" +
        "</div>" +
        '<div class="pricing-check-desc">' + escHtml(desc) + "</div>";
    }

    function renderSnapshotDetail(snap) {
      if (!snapDetail || !snap) return;
      var dims = snap.costs;
      var dimText = "① $" + dims[0] + " · ② $" + dims[1] + " · ③ $" + dims[2] + " · ④ $" + dims[3];
      var extra = [];
      if (snap.portDelta) extra.push("+$" + snap.portDelta + " " + t.portAdjLbl);
      if (snap.cifFreight) extra.push("+$" + snap.cifFreight + " " + t.cifAdjLbl);
      if (extra.length) dimText += " (" + extra.join(", ") + ")";

      var specLine =
        (t.comm[snap.commodity] || snap.commodity) + " · " +
        (t.port[snap.port] || snap.port) + " · " +
        snap.term + " · " +
        (t.qty[snap.qty] || snap.qty) + " · " +
        (t.freq[snap.freq] || snap.freq);

      snapDetail.innerHTML =
        '<div class="pricing-snap-detail-head">' +
        "<strong>" + escHtml(t.snapDetailTitle) + "</strong>" +
        '<span class="pricing-snap-id-pill">' + escHtml(snap.id) + "</span>" +
        "</div>" +
        '<dl class="pricing-snap-dl">' +
        "<div><dt>" + escHtml(t.dTs) + "</dt><dd>" + escHtml(snap.ts) + "</dd></div>" +
        "<div><dt>" + escHtml(t.dSpec) + "</dt><dd>" + escHtml(specLine) + "</dd></div>" +
        '<div class="pricing-snap-dl-wide"><dt>' + escHtml(t.dDims) + "</dt><dd>" + escHtml(dimText) + "</dd></div>" +
        "<div><dt>" + escHtml(t.dFloor) + "</dt><dd>USD " + fmtNum(snap.floor) + " / t</dd></div>" +
        "<div><dt>" + escHtml(t.dAnchor) + "</dt><dd>USD " + fmtNum(snap.anchor) + " / t</dd></div>" +
        "<div><dt>" + escHtml(t.dQuote) + "</dt><dd><strong>USD " + fmtNum(snap.quote) + " / t</strong></dd></div>" +
        '<div><dt>' + escHtml(t.dSpread) + '</dt><dd class="is-pos">' + escHtml(fmtSigned(snap.spread)) + " / t</dd></div>" +
        "<div><dt>" + escHtml(t.dSwing) + "</dt><dd>±$" + snap.swing + " / t</dd></div>" +
        '<div><dt>' + escHtml(t.dRisk) + '</dt><dd class="is-pos">' + escHtml(t.snapStatusOk) + "</dd></div>" +
        "<div><dt>" + escHtml(t.dApprover) + "</dt><dd>" + escHtml(t.snapApproverOk) + "</dd></div>" +
        "</dl>";
    }

    function renderSnapshotTable() {
      if (!snapTbody) return;
      var html = "";
      var activeSnap = state.snapshots[0];
      for (var i = 0; i < state.snapshots.length; i++) {
        var s = state.snapshots[i];
        var isSel = s.id === state.selectedSnapId;
        if (isSel) activeSnap = s;
        var specCell = (t.comm[s.commodity] || s.commodity) + " · " + (t.port[s.port] || s.port) + " · " + s.term;
        html +=
          '<tr class="pricing-snap-row' + (isSel ? " is-selected" : "") + '" data-snap-id="' + escHtml(s.id) + '" tabindex="0">' +
          '<td class="pricing-snap-code">' + escHtml(s.id) + "</td>" +
          "<td>" + escHtml(s.ts) + "</td>" +
          "<td>" + escHtml(specCell) + "</td>" +
          "<td>USD " + fmtNum(s.floor) + "</td>" +
          "<td><strong>USD " + fmtNum(s.quote) + "</strong></td>" +
          '<td class="is-pos">' + escHtml(fmtSigned(s.spread)) + "/t</td>" +
          '<td><span class="pricing-snap-tag">' + escHtml(t.snapStatusOk) + "</span></td>" +
          "</tr>";
      }
      snapTbody.innerHTML = html;
      renderSnapshotDetail(activeSnap);
    }

    function renderInternal() {
      var res = computeInternal();

      // Historical applied day replay pill
      if (appliedDayBar) {
        if (state.appliedDay && state.commodity === "cpo") {
          var ad = state.appliedDay;
          appliedDayBar.hidden = false;
          appliedDayBar.innerHTML =
            "<span>" +
            escHtml(
              t.appliedPrefix + " " + ad.date +
              " · KPBN IDR " + fmtNum(ad.kpbn_idr) + "/kg" +
              " · FOB USD " + fmtUsd2(ad.fob_usd) + "/t" +
              " · GAPKI USD " + fmtUsd2(ad.netback_usd) + "/t" +
              " · HR $" + fmtUsd2(ad.hr_usd) + "/t"
            ) +
            "</span>" +
            '<button type="button" class="pricing-clear-day-btn" data-clear-applied-day>' + escHtml(t.appliedClear) + "</button>";
          var clrBtn = appliedDayBar.querySelector("[data-clear-applied-day]");
          if (clrBtn) {
            clrBtn.addEventListener("click", function () {
              state.appliedDay = null;
              applyPreset("normal");
            });
          }
        } else {
          appliedDayBar.hidden = true;
          appliedDayBar.innerHTML = "";
        }
      }

      // Update 4D cost displays and flex-proportional stacked bar (zero percent signs)
      for (var idx = 0; idx < 4; idx++) {
        var valNode = board.querySelector('[data-cost-val="' + idx + '"]');
        if (valNode) valNode.textContent = "$" + fmtNum(state.costs[idx]);
        var segNode = board.querySelector('[data-cost-seg="' + idx + '"]');
        if (segNode) segNode.style.flex = Math.max(10, state.costs[idx]) + " 1 0";
      }
      if (floorEl) floorEl.textContent = fmtNum(res.floor);
      if (floorNoteEl) {
        if (res.portDelta || res.cifFreight) {
          var parts = [];
          if (res.portDelta) parts.push(t.portAdjLbl + " +$" + res.portDelta + "/t");
          if (res.cifFreight) parts.push(t.cifAdjLbl + " +$" + res.cifFreight + "/t");
          floorNoteEl.textContent = t.floorNoteAdj + parts.join(" · ");
        } else {
          floorNoteEl.textContent = t.floorNoteBase;
        }
      }

      // Preset button active states
      for (var pi = 0; pi < presetBtns.length; pi++) {
        var pb = presetBtns[pi];
        var isCur = pb.getAttribute("data-risk-preset") === state.preset;
        pb.classList.toggle("is-active", isCur);
        pb.setAttribute("aria-pressed", isCur ? "true" : "false");
      }

      // Banner
      if (bannerEl) {
        bannerEl.classList.toggle("is-ok", !res.locked);
        bannerEl.classList.toggle("is-locked", res.locked);
        bannerEl.classList.toggle("is-breaker", res.breakerBad && !res.anchorBad && !res.valveBad);
        if (!res.locked) {
          bannerEl.innerHTML =
            '<div class="pricing-banner-title">' + escHtml(t.bannerOkTitle) + "</div>" +
            '<div class="pricing-banner-sub">' + escHtml(t.bannerOkSub) + "</div>";
        } else {
          var reasons = [];
          if (res.anchorBad) reasons.push(t.reasonAnchor);
          if (res.valveBad) reasons.push(t.reasonValve);
          if (res.breakerBad) reasons.push(t.reasonBreaker);
          bannerEl.innerHTML =
            '<div class="pricing-banner-title">' + escHtml(t.bannerLockTitle) + " · " + escHtml(t.bannerReview) + "</div>" +
            '<div class="pricing-banner-sub">' + escHtml(reasons.join(" / ")) + "</div>";
        }
      }

      // 4 Defense Line Checks
      setCheckBox(
        chkAnchor,
        t.chkAnchorName,
        res.anchorBad ? t.pillAnchorBad : t.pillAnchorOk,
        res.anchorBad
          ? t.descAnchorBad(fmtNum(res.floor), fmtNum(res.anchor), fmtNum(Math.max(1, res.floor - res.anchor)))
          : t.descAnchorOk(fmtNum(res.floor), fmtNum(res.anchor), fmtNum(res.netback)),
        res.anchorBad
      );
      setCheckBox(
        chkValve,
        t.chkValveName,
        res.valveBad ? t.pillValveBad : t.pillValveOk,
        res.valveBad ? t.descValveBad(res.spread) : t.descValveOk(res.spread),
        res.valveBad
      );
      setCheckBox(
        chkBreaker,
        t.chkBreakerName,
        res.breakerBad ? t.pillBreakerBad : t.pillBreakerOk,
        res.breakerBad ? t.descBreakerBad(res.swing) : t.descBreakerOk(res.swing),
        res.breakerBad
      );
      setCheckBox(
        chkSnap,
        t.chkSnapName,
        t.pillSnapOk,
        t.descSnap(state.snapshots.length),
        false
      );

      // Margin adj label
      if (intMarginVal) intMarginVal.textContent = fmtSigned(state.marginAdj) + "/t";

      // Quote Output Card
      if (intQuoteCard) {
        intQuoteCard.classList.toggle("is-locked", res.locked);
        var spreadCls = res.spread >= REDLINE_MARGIN ? "is-pos" : "is-neg";
        intQuoteCard.innerHTML =
          '<div class="pricing-quote-main">' +
          '<span class="pricing-quote-kicker">' + escHtml(res.locked ? t.quoteBlocked : t.quoteRec) + "</span>" +
          '<strong class="pricing-quote-price">' + (res.locked ? "LOCKED" : ("USD " + fmtNum(res.quote) + " / t")) + "</strong>" +
          '<span class="pricing-quote-sub">' + escHtml(res.locked ? t.quoteBlockedSub : t.quoteFormula) + "</span>" +
          "</div>" +
          '<div class="pricing-quote-metrics">' +
          '<div><span>' + escHtml(t.quoteMargin) + '</span><strong class="' + spreadCls + '">' + escHtml(fmtSigned(res.spread)) + " / t</strong></div>" +
          "<div><span>" + escHtml(t.quoteAnchor) + "</span><strong>USD " + fmtNum(res.anchor) + " / t</strong></div>" +
          "</div>";
      }

      // Generate Quote Button
      if (genBtn) {
        genBtn.disabled = res.locked;
        genBtn.classList.toggle("is-locked", res.locked);
        genBtn.textContent = res.locked ? t.btnGenLock : t.btnGenOk;
      }
    }

    function applyPreset(presetKey) {
      var m = COMMODITIES[state.commodity] || COMMODITIES.cpo;
      var baseCosts = m.costs.slice();
      var baseFloor = baseCosts[0] + baseCosts[1] + baseCosts[2] + baseCosts[3];
      var headroom = m.anchor - baseFloor;

      state.appliedDay = null;
      state.preset = presetKey;
      state.costs = baseCosts;
      state.marginAdj = 0;
      state.swing24h = 14;

      if (presetKey === "inverted") {
        state.costs[0] = baseCosts[0] + headroom + 10;
        state.swing24h = 18;
      } else if (presetKey === "redline") {
        state.costs[0] = baseCosts[0] + Math.max(10, headroom - 20);
        state.swing24h = 16;
        state.marginAdj = -10;
      } else if (presetKey === "breaker") {
        state.swing24h = 42;
      }

      if (intMarginAdj) intMarginAdj.value = String(state.marginAdj);
      renderInternal();
    }

    for (var ri = 0; ri < presetBtns.length; ri++) {
      presetBtns[ri].addEventListener("click", function () {
        applyPreset(this.getAttribute("data-risk-preset"));
      });
    }

    for (var si = 0; si < stepBtns.length; si++) {
      stepBtns[si].addEventListener("click", function () {
        var idx = parseInt(this.getAttribute("data-cost-idx"), 10);
        var delta = parseInt(this.getAttribute("data-cost-step"), 10);
        if (idx >= 0 && idx < 4 && !isNaN(delta)) {
          var nextVal = state.costs[idx] + delta;
          if (nextVal < 15) nextVal = 15;
          if (nextVal > 1400) nextVal = 1400;
          state.costs[idx] = nextVal;
          state.preset = "custom";
          renderInternal();
        }
      });
    }

    if (intComm) {
      intComm.addEventListener("change", function () {
        state.commodity = this.value;
        applyPreset("normal");
      });
    }
    if (intQty) {
      intQty.addEventListener("change", function () {
        state.qty = this.value;
        renderInternal();
      });
    }
    if (intPort) {
      intPort.addEventListener("change", function () {
        state.port = this.value;
        renderInternal();
      });
    }
    if (intFreq) {
      intFreq.addEventListener("change", function () {
        state.freq = this.value;
        renderInternal();
      });
    }
    if (intTerm) {
      intTerm.addEventListener("change", function () {
        state.term = this.value;
        renderInternal();
      });
    }
    if (intMarginAdj) {
      intMarginAdj.addEventListener("input", function () {
        state.marginAdj = parseInt(this.value, 10) || 0;
        if (state.preset === "normal" && state.marginAdj !== 0) {
          state.preset = "custom";
        }
        renderInternal();
      });
    }

    if (genBtn) {
      genBtn.addEventListener("click", function () {
        var res = computeInternal();
        if (res.locked) return;
        state.seq += 1;
        var now = new Date();
        var refDate = (state.appliedDay && state.commodity === "cpo") ? state.appliedDay.date : "2026-12-12";
        var stamp = refDate + " " + pad2(now.getHours()) + ":" + pad2(now.getMinutes()) + " WIB";
        var newId = "SNAP-" + refDate.replace(/-/g, "") + "-" + pad3(state.seq);
        var entry = {
          id: newId,
          ts: stamp,
          commodity: state.commodity,
          port: state.port,
          term: state.term,
          qty: state.qty,
          freq: state.freq,
          costs: state.costs.slice(),
          portDelta: res.portDelta,
          cifFreight: res.cifFreight,
          floor: res.floor,
          anchor: res.anchor,
          netback: res.netback,
          quote: res.quote,
          spread: res.spread,
          swing: res.swing
        };
        state.snapshots.unshift(entry);
        state.selectedSnapId = newId;
        renderSnapshotTable();
        renderInternal();
        window.dispatchEvent(new Event("resize"));
      });
    }

    if (snapTbody) {
      snapTbody.addEventListener("click", function (ev) {
        var row = ev.target && ev.target.closest ? ev.target.closest("[data-snap-id]") : null;
        if (!row) return;
        state.selectedSnapId = row.getAttribute("data-snap-id");
        renderSnapshotTable();
      });
      snapTbody.addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        var row = ev.target && ev.target.closest ? ev.target.closest("[data-snap-id]") : null;
        if (!row) return;
        ev.preventDefault();
        state.selectedSnapId = row.getAttribute("data-snap-id");
        renderSnapshotTable();
      });
    }

    renderDailyVisuals(false, false);
    updatePublicEstimator();
    renderSnapshotTable();
    renderInternal();
  }

  window.__initPricingBoards = function (root) {
    var scope = root || document;
    var boards = scope.querySelectorAll("[data-pricing-board]");
    for (var i = 0; i < boards.length; i++) {
      bindBoard(boards[i]);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      window.__initPricingBoards();
    });
  } else {
    window.__initPricingBoards();
  }

  if (typeof MutationObserver !== "undefined") {
    var spa = document.getElementById("spa-main");
    if (spa) {
      var mo = new MutationObserver(function () {
        window.__initPricingBoards(spa);
      });
      mo.observe(spa, { childList: true });
    }
  }
})();
