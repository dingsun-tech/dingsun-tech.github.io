/* DINGSUN TECHNOLOGY — Lightweight Navigation & 3D Demo Runtime (v5.5)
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

  /* Micro-helpers scoped with :where(...) so Thread A's main.css always holds top cascade priority. */
  function ensureHelperStyles() {
    if (document.getElementById("twin-core-helper-css")) return;
    var st = document.createElement("style");
    st.id = "twin-core-helper-css";
    st.textContent = [
      ":where(.section.twin-sec){padding:84px 0;}",
      ":where(.twin-zoom-bar){position:absolute;bottom:14px;right:272px;z-index:12;display:inline-flex;align-items:center;gap:5px;}",
      ":where(.twin-zoom-btn){min-width:30px;height:30px;padding:0 8px;border-radius:999px;border:1px solid rgba(110,185,255,0.34);background:rgba(11,25,40,0.84);backdrop-filter:blur(8px);color:#E8F3FC;font-family:inherit;font-size:0.84rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:border-color .16s ease,background-color .16s ease;}",
      ":where(.twin-zoom-btn:hover){border-color:#38BDF8;background:rgba(14,139,232,0.35);color:#FFFFFF;}",
      ":where(.twin-reset-btn){font-size:0.72rem;padding:0 10px;}",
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
      ":where(.leg-line--red){border-top-style:dashed;border-top-color:#C93A32;}",
      "@media (max-width:1180px){:where(.twin-zoom-bar){right:246px;}}",
      "@media (max-width:900px){:where(.twin-zoom-bar){right:10px;bottom:10px;}:where(.twin-cockpit:not(.is-fullscreen) .twin-zoom-bar){bottom:auto;top:218px;}}",
      "@media (max-width:640px){:where(.section.twin-sec){padding:38px 0;}:where(.hud-solar-grid){grid-template-columns:repeat(3,minmax(0,1fr));}}",
      "#preview-canvas.preview-mobile :where(.twin-zoom-bar){right:10px;top:218px;bottom:auto;}",
      "#preview-canvas.preview-mobile :where(.twin-hud-grid){grid-template-columns:1fr;}"
    ].join("\n");
    document.head.appendChild(st);
  }

  /* Interactive 3D scene definitions and component telemetry (Simulated Data) */
  var DATA = {
    engineering: {
      scenes: [
        {
          yaw: -0.62, pitch: 0.56, zoom: 1.0, defaultPart: "clash",
          tabs: {
            zh: { title: "新建厂房 3D 模型与管廊碰撞核查", sub: "开工前先把厂房、钢结构、管廊与预埋件在三维模型里核查一遍。拖动旋转、滚轮缩放，点击任一构件或冲突点查看核查详情与整改状态。", kpis: [["04", "核查专业"], ["36", "关键预埋点位"], ["3D", "可旋转可点击"]] },
            en: { title: "New Plant 3D Model & Pipe-Rack Clash Check", sub: "Inspect steel structures, process pipe racks, and embedded parts in 3D before breaking ground. Orbit, zoom, and click any member or clash marker to review check details.", kpis: [["04", "Disciplines Checked"], ["36", "Embedded Points"], ["3D", "Interactive View"]] },
            id: { title: "Model 3D Pabrik Baru & Cek Tabrakan Jalur Pipa", sub: "Periksa struktur baja, rak pipa proses, dan komponen tanam dalam 3D sebelum kerja lapangan. Geser putar, gulir zoom, dan klik komponen untuk lihat detail pemeriksaan.", kpis: [["04", "Disiplin Cek"], ["36", "Titik Tanam Kunci"], ["3D", "Tampilan Interaktif"]] }
          },
          parts: {
            clash: {
              anchor: [18, 42, 8], radius: 34,
              lbl: { zh: "管廊碰撞 C-02", en: "Clash Alert C-02", id: "Tabrakan C-02" },
              info: {
                zh: { badge: "碰撞预警", name: "二层管廊碰撞预警点 C-02", rows: [["空间位置", "B 轴 4–5 跨 · +6.40 m"], ["核查内容", "桥架与蒸汽支管净距 120 mm"], ["处置建议", "桥架上抬 250 mm 待确认"]], trace: [["焊口编号", "W-PIP-042 (待复核)"], ["责任班组", "机电二队 / 管道一队"], ["现场检测人", "李工 · 质检员"], ["第三方检测", "独立无损检测机构 (模拟)"], ["当前状态", "图纸阶段已拦截"]] },
                en: { badge: "Clash Alert", name: "Upper Pipe-Rack Clash C-02", rows: [["Location", "Grid B / Bay 4–5 · +6.40 m"], ["Finding", "Tray vs steam branch 120 mm"], ["Action", "Raise tray +250 mm (Pending)"]], trace: [["Weld ID", "W-PIP-042 (On hold)"], ["Trades", "MEP Team 2 / Piping 1"], ["Inspector", "Eng. Arif · QA Lead"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Status", "Caught before site rework"]] },
                id: { badge: "Tabrakan", name: "Titik Peringatan Tabrakan C-02", rows: [["Lokasi", "As B / Bentang 4–5 · +6.40 m"], ["Temuan", "Rak kabel vs pipa uap 120 mm"], ["Saran", "Naikkan rak +250 mm (Tunggu)"]], trace: [["Nomor Las", "W-PIP-042 (Ditahan)"], ["Tim Kerja", "Tim MEP 2 / Tim Pipa 1"], ["Pemeriksa", "Ir. Arif · QC Proyek"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Status", "Tertangkap sebelum bongkar"]] }
              }
            },
            hall: {
              anchor: [-72, 46, -24], radius: 48,
              lbl: { zh: "新建钢构厂房", en: "Steel Plant Hall", id: "Gedung Baja" },
              info: {
                zh: { badge: "主体钢构", name: "新建主厂房钢结构（1–6 轴）", rows: [["结构形式", "三跨门式刚架 · +11.5 m"], ["算量核对", "模型 428 t vs 清单 431 t"], ["施工状态", "主柱吊装完成 · 验收中"]], trace: [["抽检焊口", "W-STR-088 (全熔透)"], ["施焊焊工", "王伟 · #S-042"], ["现场检测人", "陈工 · 钢构质检"], ["第三方检测", "独立无损检测机构 (模拟)"], ["检验结论", "UT 超声波 · 合格"]] },
                en: { badge: "Steel Frame", name: "New Process Hall (Grid 1–6)", rows: [["Structure", "3-bay portal · +11.5 m"], ["BOQ Match", "Model 428 t vs BOQ 431 t"], ["Progress", "Columns up · Alignment check"]], trace: [["Sample Weld", "W-STR-088 (Full pen.)"], ["Welder", "B. Santoso · #S-042"], ["Inspector", "Eng. Dewi · Steel QA"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "UT Ultrasonic · Passed"]] },
                id: { badge: "Struktur Baja", name: "Gedung Pabrik Baja (As 1–6)", rows: [["Struktur", "Portal 3 bentang · +11.5 m"], ["Cek Volume", "Model 428 t vs BOQ 431 t"], ["Progres", "Kolom terpasang · Cek balok"]], trace: [["Sampel Las", "W-STR-088 (Penuh)"], ["Pengelas", "B. Santoso · #S-042"], ["Pemeriksa", "Ir. Dewi · QC Baja"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "UT Ultrasonik · Lulus"]] }
              }
            },
            rack: {
              anchor: [66, 36, -16], radius: 40,
              lbl: { zh: "二层工艺管廊", en: "Process Pipe Rack", id: "Rak Pipa" },
              info: {
                zh: { badge: "管廊系统", name: "双层工艺管廊与热力主干线", rows: [["管线组成", "水 / 蒸汽 / 物料 6 条线"], ["今日进展", "管段吊装 78% · 待测 28 口"], ["协调提示", "配套调节阀预警 +4 天"]], trace: [["主焊口", "W-PIP-042 (DN200)"], ["施焊焊工", "张强 · #W-118"], ["现场检测人", "李工 · 质检员"], ["第三方检测", "独立无损检测机构 (模拟)"], ["检验结论", "RT + PT 合格"]] },
                en: { badge: "Pipe Rack", name: "Two-Tier Process Pipe Rack", rows: [["Lines", "Water, steam, feed (6 lines)"], ["Progress", "78% spools up · 28 NDT queued"], ["Notice", "Control valves +4d risk listed"]], trace: [["Main Weld", "W-PIP-042 (DN200)"], ["Welder", "R. Pratama · #W-118"], ["Inspector", "Eng. Arif · QA Lead"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "RT + PT Passed"]] },
                id: { badge: "Rak Pipa", name: "Rak Pipa Proses Dua Tingkat", rows: [["Jalur", "Air, uap, bahan (6 jalur)"], ["Progres", "78% terpasang · 28 uji NDT"], ["Catatan", "Katup kontrol berisiko +4 hari"]], trace: [["Las Utama", "W-PIP-042 (DN200)"], ["Pengelas", "R. Pratama · #W-118"], ["Pemeriksa", "Ir. Arif · QC Proyek"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "RT + PT Lulus"]] }
              }
            },
            embed: {
              anchor: [-18, 12, 62], radius: 34,
              lbl: { zh: "预埋件 E-14", en: "Embedded E-14", id: "Tanam E-14" },
              info: {
                zh: { badge: "预埋核查", name: "泵组基础预埋件区 E-14", rows: [["点位数量", "本区 12 处 / 全场 36 处"], ["差异提示", "C 版新增 3 处待清单同步"], ["留底方式", "浇筑前拍照绑定坐标"]], trace: [["关联批次", "混凝土批号 #C-0419"], ["浇筑班组", "土建二班 · 已签认"], ["现场检测人", "周工 · 监理复核"], ["第三方检测", "试块 28 天抗压 (模拟)"], ["检验结论", "偏差 <= 2 mm · 合格"]] },
                en: { badge: "Embedded Check", name: "Pump Pad Bolts Zone E-14", rows: [["Count", "12 pts here / 36 site total"], ["Variance", "Rev.C +3 sleeves pending sync"], ["Proof", "Pre-pour photos pinned to 3D"]], trace: [["Pour Lot", "Concrete #C-0419"], ["Crew", "Civil Crew 2 · Signed"], ["Inspector", "Eng. Hadi · Civil QA"], ["3rd-Party Lab", "28-day Cylinder Test (Sim)"], ["Result", "Offset <= 2 mm · Passed"]] },
                id: { badge: "Cek Tanam", name: "Baut Tanam Fondasi E-14", rows: [["Jumlah", "12 titik / 36 total proyek"], ["Selisih", "Rev.C +3 selongsong cek BOQ"], ["Bukti", "Foto pra-cor terikat ke 3D"]], trace: [["Batch Cor", "Beton #C-0419"], ["Tim Kerja", "Tim Sipil 2 · Sah"], ["Pemeriksa", "Ir. Hadi · QC Sipil"], ["Lembaga Uji", "Uji Tekan 28 Hari (Sim)"], ["Hasil Uji", "Deviasi <= 2 mm · Lulus"]] }
              }
            },
            solar: {
              anchor: [-72, 74, -24], radius: 36,
              lbl: { zh: "屋顶光伏预留区", en: "Rooftop PV Bay", id: "PLTS Atap" },
              info: {
                zh: { badge: "屋顶光伏", name: "厂房屋顶光伏支架预留区", rows: [["装机预留", "南坡 1.8 MWp 荷载与桥架"], ["核查要点", "夹具避让采光带与接地网"], ["移交价值", "接线路径直通生产期孪生"]], trace: [["防雷焊点", "W-GND-015 (镀锌扁钢)"], ["施焊焊工", "刘涛 · #E-073"], ["现场检测人", "李工 · 电气质检"], ["第三方检测", "接地电阻检测 (模拟)"], ["检验结论", "实测 0.8 Ohm · 合格"]] },
                en: { badge: "Rooftop PV", name: "Plant Roof PV Mount Corridor", rows: [["Reserved", "1.8 MWp roof load & DC tray"], ["Review", "Skylight & earthing clearance OK"], ["Handover", "Routing goes straight to ops twin"]], trace: [["Ground Weld", "W-GND-015 (Earthing)"], ["Welder", "T. Wijaya · #E-073"], ["Inspector", "Eng. Arif · Elec QA"], ["3rd-Party Test", "Earth Resistance (Sim)"], ["Result", "0.8 Ohm · Passed"]] },
                id: { badge: "PLTS Atap", name: "Area Dudukan PLTS Atap", rows: [["Cadangan", "Beban 1.8 MWp & jalur kabel DC"], ["Tinjauan", "Aman dari atap terang & petir"], ["Serah Terima", "Jalur masuk ke kembaran operasi"]], trace: [["Las Tanah", "W-GND-015 (Pentanahan)"], ["Pengelas", "T. Wijaya · #E-073"], ["Pemeriksa", "Ir. Arif · QC Listrik"], ["Lembaga Uji", "Uji Tahanan Tanah (Sim)"], ["Hasil Uji", "0.8 Ohm · Lulus"]] }
              }
            }
          }
        },
        {
          yaw: -0.45, pitch: 0.62, zoom: 1.06, defaultPart: "pipeU07",
          tabs: {
            zh: { title: "焊口追溯与地下暗管留底沙盘", sub: "逐道焊口对应焊工、检测人与第三方检测机构，地下暗管埋深与坐标留底存档。点击管段或焊口节点查看追溯记录。", kpis: [["128", "焊口留底数"], ["18", "地下暗管档案"], ["3D", "可旋转可点击"]] },
            en: { title: "Weld Traceability & Concealed Pipe Sandbox", sub: "Every weld links to welder, site inspector, and third-party testing agency; underground runs store burial depth and grid coordinates. Click any run or weld ring to inspect.", kpis: [["128", "Welds Archived"], ["18", "Concealed Runs"], ["3D", "Interactive View"]] },
            id: { title: "Penelusuran Las & Arsip Pipa Bawah Tanah", sub: "Tiap sambungan las tertaut ke pengelas, pemeriksa, dan lembaga uji independen; pipa bawah tanah menyimpan kedalaman dan koordinat.", kpis: [["128", "Arsip Titik Las"], ["18", "Jalur Pipa Tanam"], ["3D", "Tampilan Interaktif"]] }
          },
          parts: {
            pipeU07: {
              anchor: [-22, -16, 26], radius: 42,
              lbl: { zh: "地下暗管 U-07", en: "Concealed U-07", id: "Pipa Tanam U-07" },
              info: {
                zh: { badge: "地下暗管", name: "地下工艺暗管 U-07（坐标留底）", rows: [["埋深标高", "-2.10 m · X:142.8 / Y:88.4"], ["管材规格", "DN200 碳钢 + 3PE 防腐"], ["运维价值", "多年后检修精准定位不盲挖"]], trace: [["隐蔽焊口", "W-UG-007 ~ W-UG-012"], ["施焊焊工", "张强 · #W-118"], ["现场检测人", "李工 · 隐蔽验收"], ["第三方检测", "独立无损检测机构 (模拟)"], ["检验结论", "100% RT + 1.8 MPa 合格"]] },
                en: { badge: "Concealed Run", name: "Underground Process Line U-07", rows: [["Depth & Grid", "-2.10 m · X:142.8 / Y:88.4"], ["Spec", "DN200 Carbon Steel + 3PE"], ["Handover", "Exact route stays visible years later"]], trace: [["Buried Welds", "W-UG-007 to W-UG-012"], ["Welder", "R. Pratama · #W-118"], ["Inspector", "Eng. Arif · Concealed QA"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "100% RT + 1.8 MPa OK"]] },
                id: { badge: "Pipa Tanam", name: "Pipa Proses Bawah Tanah U-07", rows: [["Kedalaman", "-2.10 m · X:142.8 / Y:88.4"], ["Spek", "DN200 Baja + pelindung 3PE"], ["Manfaat", "Perbaikan tepat tanpa gali acak"]], trace: [["Las Tanam", "W-UG-007 s/d W-UG-012"], ["Pengelas", "R. Pratama · #W-118"], ["Pemeriksa", "Ir. Arif · Inspeksi"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "100% RT + 1.8 MPa Lulus"]] }
              }
            },
            pipeU03: {
              anchor: [36, -14, -18], radius: 40,
              lbl: { zh: "消防暗管 U-03", en: "Fire Main U-03", id: "Pemadam U-03" },
              info: {
                zh: { badge: "消防环网", name: "地下消防环网主干线 U-03", rows: [["埋深标高", "-1.85 m · 主厂房北侧环路"], ["试压留痕", "稳压 2 小时零压降"], ["档案状态", "绑定竣工照片待移交"]], trace: [["环网焊口", "W-FIR-021 (补口留照)"], ["施焊焊工", "赵磊 · #W-205"], ["现场检测人", "周工 · 监理工程师"], ["第三方检测", "消防管网水压查验 (模拟)"], ["检验结论", "1.6 MPa 试压 · 合格"]] },
                en: { badge: "Fire Loop", name: "Underground Firewater Main U-03", rows: [["Depth", "-1.85 m · North plant loop"], ["Test Log", "2-hr hold zero pressure drop"], ["Archive", "Geo-photos linked for handover"]], trace: [["Loop Weld", "W-FIR-021 (Patch photo)"], ["Welder", "H. Kusuma · #W-205"], ["Inspector", "Eng. Hadi · Supervisor"], ["3rd-Party Test", "Fire Hydrotest Witness (Sim)"], ["Result", "1.6 MPa hold · Passed"]] },
                id: { badge: "Jalur Pemadam", name: "Pipa Pemadam Bawah Tanah U-03", rows: [["Kedalaman", "-1.85 m · Lingkar utara"], ["Uji Tekan", "Tahan 2 jam tanpa turun"], ["Arsip", "Foto terlampir siap serah"]], trace: [["Las Induk", "W-FIR-021 (Foto sambung)"], ["Pengelas", "H. Kusuma · #W-205"], ["Pemeriksa", "Ir. Hadi · Pengawas"], ["Lembaga Uji", "Uji Tekan Pemadam (Sim)"], ["Hasil Uji", "Tahan 1.6 MPa · Lulus"]] }
              }
            },
            weld42: {
              anchor: [-42, 34, -16], radius: 32,
              lbl: { zh: "焊口 W-PIP-042", en: "Weld W-PIP-042", id: "Las W-PIP-042" },
              info: {
                zh: { badge: "焊口档案", name: "工艺主干管焊口 W-PIP-042", rows: [["管道等级", "Class 300 蒸汽 · #E7018"], ["检测方式", "100% 射线 RT + 渗透 PT"], ["留痕附件", "坡口、层温与底片号入档"]], trace: [["焊口编号", "W-PIP-042"], ["施焊焊工", "张强 · #W-118"], ["现场检测人", "李工 · 质检员"], ["第三方检测", "独立无损检测机构 (模拟)"], ["检验结论", "底片 I 级 · 合格"]] },
                en: { badge: "Weld Record", name: "Main Steam Pipe Weld W-PIP-042", rows: [["Pipe Class", "Class 300 Steam · #E7018"], ["Method", "100% RT + Penetrant PT"], ["Attachments", "Bevel, temp & film ID stored"]], trace: [["Weld ID", "W-PIP-042"], ["Welder", "R. Pratama · #W-118"], ["Inspector", "Eng. Arif · QA Specialist"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "Film Grade I · Passed"]] },
                id: { badge: "Arsip Las", name: "Sambungan Las Pipa Uap W-PIP-042", rows: [["Kelas Pipa", "Class 300 Uap · #E7018"], ["Metode Uji", "100% RT + Penetran PT"], ["Lampiran", "Foto bevel, suhu & no film"]], trace: [["Nomor Las", "W-PIP-042"], ["Pengelas", "R. Pratama · #W-118"], ["Pemeriksa", "Ir. Arif · Spesialis QC"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "Film Kelas I · Lulus"]] }
              }
            },
            valveSkid: {
              anchor: [58, 28, 32], radius: 36,
              lbl: { zh: "阀门计量橇", en: "Valve Skid", id: "Skid Katup" },
              info: {
                zh: { badge: "设备撬块", name: "进场调压与流量计量橇", rows: [["紧固记录", "法兰定扭矩逐颗签字留痕"], ["材质核对", "炉号与材质书 100% 一致"], ["到货提醒", "高压调节阀已入本周催货"]], trace: [["连接焊口", "W-SKD-011 (接管嘴)"], ["施焊焊工", "王伟 · #S-042"], ["现场检测人", "李工 · 质检员"], ["第三方检测", "独立无损检测机构 (模拟)"], ["检验结论", "PT 渗透探伤 · 合格"]] },
                en: { badge: "Valve Skid", name: "Regulating & Metering Skid", rows: [["Bolt Log", "Flange torque signed per bolt"], ["Material Cert", "Heat numbers 100% matched"], ["Delivery Note", "Spare valve on expediting list"]], trace: [["Nozzle Weld", "W-SKD-011 (Tie-in)"], ["Welder", "B. Santoso · #S-042"], ["Inspector", "Eng. Arif · Site QA"], ["3rd-Party NDT", "Independent NDT Lab (Sim)"], ["Result", "PT Penetrant · Passed"]] },
                id: { badge: "Skid Katup", name: "Skid Pengatur & Meter Aliran", rows: [["Baut Flensa", "Torsi baut dicatat & sah"], ["Sertifikat", "Nomor peleburan 100% cocok"], ["Catatan", "Katup cadangan di daftar kejar"]], trace: [["Las Sambung", "W-SKD-011 (Sambungan)"], ["Pengelas", "B. Santoso · #S-042"], ["Pemeriksa", "Ir. Arif · QC Proyek"], ["Lembaga Uji", "Lembaga Uji Independen (Sim)"], ["Hasil Uji", "PT Penetran · Lulus"]] }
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
      pushBox(list, proj, -72, 0, -24, 92, 54, 88, "#386890", { alpha: 0.42, edge: "#7DD3FC" });
      for (var bx = -112; bx <= -32; bx += 26) {
        pushPipe(list, proj, [bx, 0, -66], [bx, 56, -66], 2.2, "#93C5FD");
        pushPipe(list, proj, [bx, 0, 18], [bx, 56, 18], 2.2, "#93C5FD");
        pushPipe(list, proj, [bx, 56, -66], [bx, 56, 18], 2.4, "#BAE6FD");
      }
      pushBox(list, proj, -72, 55, -24, 74, 4, 62, "#1D4ED8", { solar: true, edge: "#93C5FD" });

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
      pushPipe(list, proj, [-108, -18, 26], [96, -18, 26], 4.2, "#10B981", { zBias: -20 });
      pushPipe(list, proj, [-22, -18, 26], [-22, 6, 26], 3.5, "#10B981", { zBias: -15 });
      pushPipe(list, proj, [-90, -14, -18], [96, -14, -18], 3.8, "#38BDF8", { zBias: -20 });
      pushPipe(list, proj, [36, -14, -74], [36, -14, 44], 3.8, "#38BDF8", { zBias: -20 });
      pushPipe(list, proj, [-70, -10, 56], [76, -10, 56], 2.8, "#F59E0B", { dashed: true, zBias: -20 });

      pushBox(list, proj, 0, -4, 0, 240, 4, 176, "#1E3A5F", { alpha: 0.44, edge: "#7DD3FC", dashed: true, zBias: 5 });

      pushBox(list, proj, 58, 0, 32, 46, 10, 34, "#475569", { edge: "#94A3B8" });
      pushCylinder(list, proj, 48, 10, 32, 6, 18, "#0E8BE8", { dome: true });
      pushCylinder(list, proj, 68, 10, 32, 6, 14, "#42BA12", { dome: true });
      pushPipe(list, proj, [-80, 34, -16], [58, 34, -16], 3.6, "#CBD5E1");
      pushPipe(list, proj, [58, 34, -16], [58, 22, 32], 3.2, "#CBD5E1");

      var welds = [[-42, 34, -16], [-10, 34, -16], [24, 34, -16], [58, 26, 12]];
      welds.forEach(function (wp, wi) {
        var gp = proj(wp[0], wp[1], wp[2]);
        list.push({
          z: gp.z + 40,
          draw: function (ctx) {
            ctx.beginPath();
            ctx.arc(gp.x, gp.y, wi === 0 ? 7.5 : 5, 0, Math.PI * 2);
            ctx.fillStyle = wi === 0 ? "#F59E0B" : "#38BDF8";
            ctx.fill();
            ctx.strokeStyle = "#FFFFFF";
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        });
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
      var labelsFs = {
        zh: ["全屏查看", "退出全屏"],
        en: ["Fullscreen", "Exit Fullscreen"],
        id: ["Layar Penuh", "Keluar Layar Penuh"]
      }[lang];
      fsBtn.addEventListener("click", function () {
        var on = !cockpit.classList.contains("is-fullscreen");
        cockpit.classList.toggle("is-fullscreen", on);
        fsBtn.textContent = on ? labelsFs[1] : labelsFs[0];
        setTimeout(resizeCanvas, 30);
      });
    }

    if (section) {
      section.querySelectorAll("[data-twin-tab]").forEach(function (tabBtn) {
        tabBtn.addEventListener("click", function () {
          var nextIdx = parseInt(tabBtn.getAttribute("data-twin-tab") || "0", 10) || 0;
          if (nextIdx === sceneIdx) return;
          sceneIdx = nextIdx;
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

        hitBoxes.push({ id: pid, bx: bx, by: by, pw: pw, ph: ph, px: p3.x, py: p3.y, pr: compact ? 22 : 28 });
      });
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

    var teachBtn = cockpit.querySelector("[data-twin-teach]");
    if (teachBtn) {
      teachBtn.addEventListener("click", function () {
        state.taught = true;
        updateHud();
        drawFrame();
      });
    }

    var fsBtn = cockpit.querySelector("[data-twin-fullscreen]");
    if (fsBtn) {
      var labelsFs = {
        zh: ["全屏查看", "退出全屏"],
        en: ["Fullscreen", "Exit Fullscreen"],
        id: ["Layar Penuh", "Keluar Layar Penuh"]
      }[lang];
      fsBtn.addEventListener("click", function () {
        var on = !cockpit.classList.contains("is-fullscreen");
        cockpit.classList.toggle("is-fullscreen", on);
        fsBtn.textContent = on ? labelsFs[1] : labelsFs[0];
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
          var txt = sc.tabs[lang] || sc.tabs.en;
          var titleEl = section.querySelector("[data-twin-title]");
          var subEl = section.querySelector("[data-twin-subtitle]");
          if (titleEl) titleEl.textContent = txt.title;
          if (subEl) subEl.textContent = txt.sub;
          txt.kpis.forEach(function (k, ki) {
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
