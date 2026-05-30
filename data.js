(function () {
  'use strict';

  const MALE=['สมชาย','สมศักดิ์','วิชัย','ประสิทธิ์','ธนกร','อนุชา','ปิยะ','กิตติ','ณัฐพล','พงษ์ศักดิ์','สุรชัย','วีระ','บุญมา','ชาญชัย','ธีรพล','ชัยวัฒน์','อภิสิทธิ์','สุเมธ','ณรงค์','เกษม','จิรายุ','ธนภัทร','ปณิธาน','วัชระ','ณัฐวุฒิ','พีรพัฒน์','กฤษณ์','ศราวุธ','ภูวนัย','ชนะ','สุขสันต์','บรรจง','วิสูตร','อาทิตย์','พิสิฐ','นรินทร์','ฤทธิ์ชัย','พัฒนพล','ทรงวุฒิ','ชาตรี'];
  const FEMALE=['สมหญิง','วิภา','สุดา','นิตยา','มาลี','ศิริวรรณ','ปรียา','รัตนา','กัลยา','ณัฐธิดา','ภัทรา','สุภาพร','พรทิพย์','เบญจมาภรณ์','อัมพร','ปวีณา','ธิดารัตน์','อรุณรัตน์','กาญจนา','ฉัตรทิพย์','วรรณา','สิริพร','ลลิตา','ทิพวัลย์','จิตรา','ณัชชา','พิมพ์ชนก','สุนิสา','มณีนุช','วิลาวัณย์','อรนุช','ปทุมวดี','ภัสสรา','ชุติมา','พัชราภา','สายชล','ขวัญจิตร','นัทธมน','ธัญญรัตน์','เพ็ญพิสุทธิ์'];
  const LAST=['ใจดี','สุขสม','แสงทอง','พงษ์ไพร','ทองคำ','วิเศษสม','บุญเรือง','ศรีวงศ์','มณีรัตน์','เจริญสุข','ดีงาม','นาคเกษม','สุวรรณ','บัวแก้ว','พานทอง','ดวงดี','ศักดิ์สิทธิ์','รุ่งเรือง','หงษ์ทอง','เพชรรัตน์','สุริยา','จันทร์แก้ว','บุญส่ง','เลิศฤทธิ์','ทรัพย์มาก','วงษ์ดี','ธรรมวัตร','กิจเจริญ','ประเสริฐ','โชติธรรม','ชินวงศ์','สิทธิชัย','อินทรา','ยอดดี','มีสุข','ขจรศักดิ์','ปิ่นทอง','ชำนาญ','บัณฑิต','ต้นบุญ','ลิมปนะ','สาโรช','วาสนา','ฟักทอง','ทองใบ','รักไทย','คงดี','บุญธรรม','แก้วมณี','ศรีสุข'];
  const DEPTS=['วิทยาศาสตร์','คณิตศาสตร์','ภาษาไทย','สังคมศึกษา','ภาษาอังกฤษ','พลศึกษา','ศิลปะ','ดนตรี','คอมพิวเตอร์','การงานอาชีพ'];
  const MONTHS=['','ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
  const DAY_NAMES=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];

  function seeded(seed){let s=seed;return()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};}

  function formatDate(dateStr){
    const d=new Date(dateStr+'T00:00:00');
    return{label:`${d.getDate()} ${MONTHS[d.getMonth()+1]} ${d.getFullYear()+543}`,dayName:DAY_NAMES[d.getDay()]};
  }

  function generateDemoData(){

        const teachers=[
{id:'t1',prefix:'นางสาว',firstName:'ธัญญ์พิชชา',lastName:'กาเมือง',fullName:'นางสาวธัญญ์พิชชา กาเมือง',shortName:'ธัญญ์พิชชา กาเมือง',department:'วิทยาศาสตร์และเทคโนโลยี',role:'supplementary',excluded:false},
  {id:'t2',prefix:'นาย',firstName:'อิทธิรัฐ',lastName:'น้อยเกิด',fullName:'นายอิทธิรัฐ  น้อยเกิด',shortName:'อิทธิรัฐ น้อยเกิด',department:'ฝ่ายบริหาร',role:'supplementary',excluded:false},
  {id:'t3',prefix:'นางสาว',firstName:'ศรัณยา',lastName:'วาจาทะศิลป์',fullName:'นางสาวศรัณยา วาจาทะศิลป์',shortName:'ศรัณยา วาจาทะศิลป์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'supplementary',excluded:false},
  {id:'t4',prefix:'นางสาว',firstName:'วนิดา',lastName:'บำรุงพงษ์',fullName:'นางสาววนิดา  บำรุงพงษ์',shortName:'วนิดา บำรุงพงษ์',department:'ฝ่ายบริหาร',role:'supplementary',excluded:false},
  {id:'t5',prefix:'นางสาว',firstName:'ธนกาญจน์',lastName:'ถนอมนวล',fullName:'นางสาวธนกาญจน์  ถนอมนวล',shortName:'ธนกาญจน์ ถนอมนวล',department:'วิทยาศาสตร์และเทคโนโลยี',role:'supplementary',excluded:false},
  {id:'t6',prefix:'นาย',firstName:'ภาสกร',lastName:'ช้างสาร',fullName:'นายภาสกร  ช้างสาร',shortName:'ภาสกร ช้างสาร',department:'การงานอาชีพ',role:'supplementary',excluded:false},
  {id:'t7',prefix:'นางสาว',firstName:'สุรีวัลย์',lastName:'สุขนิยม',fullName:'นางสาวสุรีวัลย์  สุขนิยม',shortName:'สุรีวัลย์ สุขนิยม',department:'ฝ่ายบริหาร',role:'supplementary',excluded:false},
  {id:'t8',prefix:'นาย',firstName:'เจนรบ',lastName:'แผ่นทอง',fullName:'นายเจนรบ แผ่นทอง',shortName:'เจนรบ แผ่นทอง',department:'วิทยาศาสตร์และเทคโนโลยี',role:'supplementary',excluded:false},
  {id:'t9',prefix:'นาง',firstName:'จำลอง',lastName:'นาคฤทธิ์',fullName:'นางจำลอง  นาคฤทธิ์',shortName:'จำลอง นาคฤทธิ์',department:'การงานอาชีพ',role:'supplementary',excluded:false},
  {id:'t10',prefix:'นาย',firstName:'ศานิต',lastName:'อินทร์เพ็ญ',fullName:'นายศานิต  อินทร์เพ็ญ',shortName:'ศานิต อินทร์เพ็ญ',department:'ฝ่ายบริหาร',role:'supplementary',excluded:false},
  {id:'t11',prefix:'นางสาว',firstName:'นงนุช',lastName:'อินทรโคกสูง',fullName:'นางสาวนงนุช อินทรโคกสูง',shortName:'นงนุช อินทรโคกสูง',department:'ฝ่ายบริหาร',role:'supplementary',excluded:false},
  {id:'t12',prefix:'นางสาว',firstName:'วิภารัตน์',lastName:'บุญวาส',fullName:'นางสาววิภารัตน์  บุญวาส',shortName:'วิภารัตน์ บุญวาส',department:'คณิตศาสตร์',role:'supplementary',excluded:false},
  {id:'t13',prefix:'นาย',firstName:'ชัยสิทธิ์',lastName:'นกลอย',fullName:'นายชัยสิทธิ์  นกลอย',shortName:'ชัยสิทธิ์ นกลอย',department:'ฝ่ายบริหาร',role:'supplementary',excluded:false},
  {id:'t14',prefix:'นาย',firstName:'เก็จชนา',lastName:'เจตน์เสนารักษ์',fullName:'นายเก็จชนา  เจตน์เสนารักษ์',shortName:'เก็จชนา เจตน์เสนารักษ์',department:'คณิตศาสตร์',role:'supplementary',excluded:false},
  {id:'t15',prefix:'นางสาว',firstName:'วิสาร์กร',lastName:'จิตตะ',fullName:'นางสาววิสาร์กร  จิตตะ',shortName:'วิสาร์กร จิตตะ',department:'คณิตศาสตร์',role:'supplementary',excluded:false},
  {id:'t16',prefix:'นาย',firstName:'พงษ์เทพ',lastName:'นิ่มตลุง',fullName:'นายพงษ์เทพ  นิ่มตลุง',shortName:'พงษ์เทพ นิ่มตลุง',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t17',prefix:'นาง',firstName:'เสาวลักษณ์',lastName:'นิ่มตลุง',fullName:'นางเสาวลักษณ์  นิ่มตลุง',shortName:'เสาวลักษณ์ นิ่มตลุง',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t18',prefix:'นาย',firstName:'ณัฐศวรรษ',lastName:'สาระจันทร์',fullName:'นายณัฐศวรรษ  สาระจันทร์',shortName:'ณัฐศวรรษ สาระจันทร์',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t19',prefix:'นางสาว',firstName:'สุลักษณา',lastName:'นกสวน',fullName:'นางสาวสุลักษณา  นกสวน',shortName:'สุลักษณา นกสวน',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t20',prefix:'นาง',firstName:'ภัทรธิราภรณ์',lastName:'เบญจมาภา',fullName:'นางภัทรธิราภรณ์  เบญจมาภา',shortName:'ภัทรธิราภรณ์ เบญจมาภา',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t21',prefix:'นางสาว',firstName:'ปราณี',lastName:'สละชีพ',fullName:'นางสาวปราณี  สละชีพ',shortName:'ปราณี สละชีพ',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t22',prefix:'นางสาว',firstName:'อมรรัตน์',lastName:'เดชครุฑ',fullName:'นางสาวอมรรัตน์  เดชครุฑ',shortName:'อมรรัตน์ เดชครุฑ',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t23',prefix:'นาย',firstName:'มนัส',lastName:'ชวดดา',fullName:'นายมนัส  ชวดดา',shortName:'มนัส ชวดดา',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t24',prefix:'นาง',firstName:'พิมพ์พรรณ',lastName:'หนูเมืองธำรง',fullName:'นางพิมพ์พรรณ  หนูเมืองธำรง',shortName:'พิมพ์พรรณ หนูเมืองธำรง',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t25',prefix:'นาง',firstName:'อารีวรรณ',lastName:'ชุ่มวิจารณ์',fullName:'นางอารีวรรณ  ชุ่มวิจารณ์',shortName:'อารีวรรณ ชุ่มวิจารณ์',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t26',prefix:'นาย',firstName:'ธน',lastName:'ธนธำรงกุล',fullName:'นายธน ธนธำรงกุล',shortName:'ธน ธนธำรงกุล',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t27',prefix:'นาง',firstName:'นิภารัตน์',lastName:'ศรีโยธา',fullName:'นางนิภารัตน์  ศรีโยธา',shortName:'นิภารัตน์ ศรีโยธา',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t28',prefix:'นางสาว',firstName:'รุ้งลาวัลย์',lastName:'รังศาสน์',fullName:'นางสาวรุ้งลาวัลย์  รังศาสน์',shortName:'รุ้งลาวัลย์ รังศาสน์',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t29',prefix:'นาย',firstName:'ณัฏฐ์',lastName:'กุลวงศ์',fullName:'นายณัฏฐ์  กุลวงศ์',shortName:'ณัฏฐ์ กุลวงศ์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t30',prefix:'นาย',firstName:'บุญโชค',lastName:'ไตรคีรีสถิต',fullName:'นายบุญโชค  ไตรคีรีสถิต',shortName:'บุญโชค ไตรคีรีสถิต',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t31',prefix:'นาง',firstName:'สุพัตรา',lastName:'กาจสันเทียะ',fullName:'นางสุพัตรา  กาจสันเทียะ',shortName:'สุพัตรา กาจสันเทียะ',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t32',prefix:'นาง',firstName:'นุชนาฐ',lastName:'ช้างสาร',fullName:'นางนุชนาฐ  ช้างสาร',shortName:'นุชนาฐ ช้างสาร',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t33',prefix:'นาย',firstName:'วิศนุกร',lastName:'ศรีโยธา',fullName:'นายวิศนุกร  ศรีโยธา',shortName:'วิศนุกร ศรีโยธา',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t34',prefix:'นาย',firstName:'สุโชติ',lastName:'ใบเนียม',fullName:'นายสุโชติ  ใบเนียม',shortName:'สุโชติ ใบเนียม',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t35',prefix:'นาง',firstName:'บุศรินทร์',lastName:'ลัทธิเดช',fullName:'นางบุศรินทร์  ลัทธิเดช',shortName:'บุศรินทร์ ลัทธิเดช',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t36',prefix:'นางสาว',firstName:'ภัทรภร',lastName:'เผยกลิ่น',fullName:'นางสาวภัทรภร  เผยกลิ่น',shortName:'ภัทรภร เผยกลิ่น',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t37',prefix:'นางสาว',firstName:'ปิยนุช',lastName:'ทองเขียว',fullName:'นางสาวปิยนุช  ทองเขียว',shortName:'ปิยนุช ทองเขียว',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t38',prefix:'นาย',firstName:'นิพนธ์',lastName:'นาบำรุง',fullName:'นายนิพนธ์  นาบำรุง',shortName:'นิพนธ์ นาบำรุง',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t39',prefix:'นางสาว',firstName:'ฐนธร',lastName:'บุญประเทือง',fullName:'นางสาวฐนธร บุญประเทือง',shortName:'ฐนธร บุญประเทือง',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t40',prefix:'นาง',firstName:'กนกภรณ์',lastName:'นิลสนธิ',fullName:'นางกนกภรณ์  นิลสนธิ',shortName:'กนกภรณ์ นิลสนธิ',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t41',prefix:'นาง',firstName:'พณาวรรณ',lastName:'พิณเสนาะ',fullName:'นางพณาวรรณ  พิณเสนาะ',shortName:'พณาวรรณ พิณเสนาะ',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t42',prefix:'นาง',firstName:'สังวาลย์',lastName:'จันทร์ทรา',fullName:'นางสังวาลย์  จันทร์ทรา',shortName:'สังวาลย์ จันทร์ทรา',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t43',prefix:'นาง',firstName:'เกษกมล',lastName:'ศรีประเสริฐ',fullName:'นางเกษกมล  ศรีประเสริฐ',shortName:'เกษกมล ศรีประเสริฐ',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t44',prefix:'นาง',firstName:'ชลธิชา',lastName:'บ่อคำ',fullName:'นางชลธิชา  บ่อคำ',shortName:'ชลธิชา บ่อคำ',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t45',prefix:'นาย',firstName:'ธีระชัย',lastName:'เอี่ยมผ่อง',fullName:'นายธีระชัย  เอี่ยมผ่อง',shortName:'ธีระชัย เอี่ยมผ่อง',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t46',prefix:'นาย',firstName:'วิไล',lastName:'คำโท',fullName:'นายวิไล  คำโท',shortName:'วิไล คำโท',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t47',prefix:'นางสาว',firstName:'จิรปรียา',lastName:'ชูยอด',fullName:'นางสาวจิรปรียา  ชูยอด',shortName:'จิรปรียา ชูยอด',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t48',prefix:'นาง',firstName:'พรหมภัสสร',lastName:'ฐิติลือสาคร',fullName:'นางพรหมภัสสร  ฐิติลือสาคร',shortName:'พรหมภัสสร ฐิติลือสาคร',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t49',prefix:'นาย',firstName:'อิศเรศ',lastName:'แก้วคง',fullName:'นายอิศเรศ  แก้วคง',shortName:'อิศเรศ แก้วคง',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t50',prefix:'นางสาว',firstName:'สุตาภัทร',lastName:'เข็มวงษ์',fullName:'นางสาวสุตาภัทร  เข็มวงษ์',shortName:'สุตาภัทร เข็มวงษ์',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t51',prefix:'นางสาว',firstName:'นันทิกา',lastName:'ชื่นสำนวล',fullName:'นางสาวนันทิกา  ชื่นสำนวล',shortName:'นันทิกา ชื่นสำนวล',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t52',prefix:'ว่าที่ ร.ต.',firstName:'นิคม',lastName:'กระออมแก้ว',fullName:'ว่าที่ ร.ต.นิคม  กระออมแก้ว',shortName:'นิคม กระออมแก้ว',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t53',prefix:'นาง',firstName:'รุ่งทิพย์',lastName:'คุ้มเหม',fullName:'นางรุ่งทิพย์ คุ้มเหม',shortName:'รุ่งทิพย์ คุ้มเหม',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t54',prefix:'นาย',firstName:'ทรงศักดิ์',lastName:'คงสมศรี',fullName:'นายทรงศักดิ์ คงสมศรี',shortName:'ทรงศักดิ์ คงสมศรี',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t55',prefix:'นางสาว',firstName:'อรธิณี',lastName:'เนยอิ่ม',fullName:'นางสาวอรธิณี  เนยอิ่ม',shortName:'อรธิณี เนยอิ่ม',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t56',prefix:'นาย',firstName:'อนัน',lastName:'สนเทียนวัด',fullName:'นายอนัน  สนเทียนวัด',shortName:'อนัน สนเทียนวัด',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t57',prefix:'นางสาว',firstName:'วีรวรรณ',lastName:'ลีวะพงษ์เพียร',fullName:'นางสาววีรวรรณ ลีวะพงษ์เพียร',shortName:'วีรวรรณ ลีวะพงษ์เพียร',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t58',prefix:'นางสาว',firstName:'สุนิสา',lastName:'กลั่นเขตการณ์',fullName:'นางสาวสุนิสา กลั่นเขตการณ์',shortName:'สุนิสา กลั่นเขตการณ์',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t59',prefix:'นาย',firstName:'นที',lastName:'ธรรมวงศ์',fullName:'นายนที  ธรรมวงศ์',shortName:'นที ธรรมวงศ์',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t60',prefix:'นาง',firstName:'รวีวรรณ',lastName:'พูนสุวรรณ',fullName:'นางรวีวรรณ  พูนสุวรรณ',shortName:'รวีวรรณ พูนสุวรรณ',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t61',prefix:'นางสาว',firstName:'อลิสา',lastName:'เกลียวสีนาค',fullName:'นางสาวอลิสา  เกลียวสีนาค',shortName:'อลิสา เกลียวสีนาค',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t62',prefix:'นางสาว',firstName:'ศิริพร',lastName:'ศรีพันธ์',fullName:'นางสาวศิริพร  ศรีพันธ์',shortName:'ศิริพร ศรีพันธ์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t63',prefix:'นาง',firstName:'สุกัญญา',lastName:'มั่นปาน',fullName:'นางสุกัญญา  มั่นปาน',shortName:'สุกัญญา มั่นปาน',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t64',prefix:'นาง',firstName:'กนกวรรณ',lastName:'กุลวงศ์',fullName:'นางกนกวรรณ  กุลวงศ์',shortName:'กนกวรรณ กุลวงศ์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t65',prefix:'นางสาว',firstName:'ศศิธร',lastName:'คำพิลา',fullName:'นางสาวศศิธร  คำพิลา',shortName:'ศศิธร คำพิลา',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t66',prefix:'นาง',firstName:'วิชชุนัย',lastName:'กุลถวายพร',fullName:'นางวิชชุนัย  กุลถวายพร',shortName:'วิชชุนัย กุลถวายพร',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t67',prefix:'นางสาว',firstName:'ศิรินพัชญ์',lastName:'สมบูรณ์เพ็ง',fullName:'นางสาวศิรินพัชญ์  สมบูรณ์เพ็ง',shortName:'ศิรินพัชญ์ สมบูรณ์เพ็ง',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t68',prefix:'นาย',firstName:'ศุภณัฐ',lastName:'มั่นปาน',fullName:'นายศุภณัฐ  มั่นปาน',shortName:'ศุภณัฐ มั่นปาน',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t69',prefix:'นาง',firstName:'วิจิตตรา',lastName:'พนมรัตน์',fullName:'นางวิจิตตรา  พนมรัตน์',shortName:'วิจิตตรา พนมรัตน์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t70',prefix:'นาย',firstName:'พิสุทธิศักดิ์',lastName:'หนูเมืองธำรง',fullName:'นายพิสุทธิศักดิ์  หนูเมืองธำรง',shortName:'พิสุทธิศักดิ์ หนูเมืองธำรง',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t71',prefix:'นาย',firstName:'ไตรรงค์',lastName:'เมธีผาติกุล',fullName:'นายไตรรงค์ เมธีผาติกุล',shortName:'ไตรรงค์ เมธีผาติกุล',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t72',prefix:'ว่าที่ ร.ต.',firstName:'อภิสิทธิ์',lastName:'วงษ์ประดิษฐ',fullName:'ว่าที่ ร.ต.อภิสิทธิ์ วงษ์ประดิษฐ',shortName:'อภิสิทธิ์ วงษ์ประดิษฐ',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t73',prefix:'นาย',firstName:'สามารถ',lastName:'มั่นปาน',fullName:'นายสามารถ  มั่นปาน',shortName:'สามารถ มั่นปาน',department:'คณิตศาสตร์',role:'regular',excluded:false},
  {id:'t74',prefix:'นางสาว',firstName:'ณัฏฐกันย์',lastName:'วรวงษ์',fullName:'นางสาวณัฏฐกันย์  วรวงษ์',shortName:'ณัฏฐกันย์ วรวงษ์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t75',prefix:'นางสาว',firstName:'สัญศนีย์',lastName:'สุริยะ',fullName:'นางสาวสัญศนีย์  สุริยะ',shortName:'สัญศนีย์ สุริยะ',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t76',prefix:'นางสาว',firstName:'ถิรนันท์',lastName:'อะสุพล',fullName:'นางสาวถิรนันท์  อะสุพล',shortName:'ถิรนันท์ อะสุพล',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t77',prefix:'นางสาว',firstName:'จุฑามาศ',lastName:'นุ่มน่วม',fullName:'นางสาวจุฑามาศ  นุ่มน่วม',shortName:'จุฑามาศ นุ่มน่วม',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t78',prefix:'นางสาว',firstName:'ศศิธร',lastName:'โพธิ์สุ่น',fullName:'นางสาวศศิธร  โพธิ์สุ่น',shortName:'ศศิธร โพธิ์สุ่น',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t79',prefix:'นาย',firstName:'อำนาจ',lastName:'เสียงสวัสดิ์',fullName:'นายอำนาจ  เสียงสวัสดิ์',shortName:'อำนาจ เสียงสวัสดิ์',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t80',prefix:'นาย',firstName:'นภางค์พงศ์',lastName:'สิงห์ทอง',fullName:'นายนภางค์พงศ์ สิงห์ทอง',shortName:'นภางค์พงศ์ สิงห์ทอง',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t81',prefix:'นางสาว',firstName:'ลัดดาวัลย์',lastName:'อินทร์เพ็ญ',fullName:'นางสาวลัดดาวัลย์  อินทร์เพ็ญ',shortName:'ลัดดาวัลย์ อินทร์เพ็ญ',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t82',prefix:'นาง',firstName:'วรัญชนา',lastName:'อุตสงควัฒน์',fullName:'นางวรัญชนา อุตสงควัฒน์',shortName:'วรัญชนา อุตสงควัฒน์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t83',prefix:'นาง',firstName:'จำรัส',lastName:'พันลำ',fullName:'นางจำรัส  พันลำ',shortName:'จำรัส พันลำ',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t84',prefix:'นาย',firstName:'อมรินทร์',lastName:'นิลบรรหาร',fullName:'นายอมรินทร์  นิลบรรหาร',shortName:'อมรินทร์ นิลบรรหาร',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t85',prefix:'นางสาว',firstName:'ฤดีมาศ',lastName:'บุญธรรม',fullName:'นางสาวฤดีมาศ  บุญธรรม',shortName:'ฤดีมาศ บุญธรรม',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t86',prefix:'นางสาว',firstName:'กานดา',lastName:'การะเกตุ',fullName:'นางสาวกานดา  การะเกตุ',shortName:'กานดา การะเกตุ',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t87',prefix:'จ.ท.',firstName:'อรรถพล',lastName:'ปิ่นทอง',fullName:'จ.ท.อรรถพล   ปิ่นทอง',shortName:'อรรถพล ปิ่นทอง',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t88',prefix:'นางสาว',firstName:'ศุภมาศ',lastName:'ขันมณี',fullName:'นางสาวศุภมาศ  ขันมณี',shortName:'ศุภมาศ ขันมณี',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t89',prefix:'นางสาว',firstName:'จุฑารัตน์',lastName:'เสนาธรรม',fullName:'นางสาวจุฑารัตน์  เสนาธรรม',shortName:'จุฑารัตน์ เสนาธรรม',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t90',prefix:'นาง',firstName:'วชิ',lastName:'วชิรวัฒก์',fullName:'นางวชิ วชิรวัฒก์',shortName:'วชิ วชิรวัฒก์',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t91',prefix:'นาย',firstName:'จิณณะ',lastName:'ทาประสิทธิ์',fullName:'นายจิณณะ ทาประสิทธิ์',shortName:'จิณณะ ทาประสิทธิ์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t92',prefix:'นาย',firstName:'ศรายุทธ',lastName:'คงสิงห์',fullName:'นายศรายุทธ  คงสิงห์',shortName:'ศรายุทธ คงสิงห์',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t93',prefix:'นางสาว',firstName:'ฑิฆัมพร',lastName:'วีรสุเมธา',fullName:'นางสาวฑิฆัมพร  วีรสุเมธา',shortName:'ฑิฆัมพร วีรสุเมธา',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t94',prefix:'นางสาว',firstName:'กิติพร',lastName:'เมล์พ่วง',fullName:'นางสาวกิติพร  เมล์พ่วง',shortName:'กิติพร เมล์พ่วง',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t95',prefix:'นาย',firstName:'วชิร',lastName:'วชิรวัฒก์',fullName:'นายวชิร วชิรวัฒก์',shortName:'วชิร วชิรวัฒก์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t96',prefix:'นาย',firstName:'ชลัมพล',lastName:'สาลีขาว',fullName:'นายชลัมพล  สาลีขาว',shortName:'ชลัมพล สาลีขาว',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t97',prefix:'นาย',firstName:'พิชิต',lastName:'ฑีฆะสุข',fullName:'นายพิชิต ฑีฆะสุข',shortName:'พิชิต ฑีฆะสุข',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t98',prefix:'นาย',firstName:'วิทยา',lastName:'คล้ายแท้',fullName:'นายวิทยา  คล้ายแท้',shortName:'วิทยา คล้ายแท้',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t99',prefix:'นางสาว',firstName:'นันทิดา',lastName:'ฉัตรทอง',fullName:'นางสาวนันทิดา  ฉัตรทอง',shortName:'นันทิดา ฉัตรทอง',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t100',prefix:'นางสาว',firstName:'ปาริชาติ',lastName:'คงขันธ์',fullName:'นางสาวปาริชาติ  คงขันธ์',shortName:'ปาริชาติ คงขันธ์',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t101',prefix:'นางสาว',firstName:'กิ่งกาญจน์',lastName:'นุ่มน่วม',fullName:'นางสาวกิ่งกาญจน์  นุ่มน่วม',shortName:'กิ่งกาญจน์ นุ่มน่วม',department:'ภาษาไทย',role:'regular',excluded:false},
  {id:'t102',prefix:'นางสาว',firstName:'นฤมล',lastName:'คำวงษา',fullName:'นางสาวนฤมล คำวงษา',shortName:'นฤมล คำวงษา',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t103',prefix:'นางสาว',firstName:'จิราพร',lastName:'อาจดวงดี',fullName:'นางสาวจิราพร อาจดวงดี',shortName:'จิราพร อาจดวงดี',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t104',prefix:'นางสาว',firstName:'อรทัย',lastName:'บัวรอด',fullName:'นางสาวอรทัย  บัวรอด',shortName:'อรทัย บัวรอด',department:'สุขศึกษาและพลศึกษา',role:'regular',excluded:false},
  {id:'t105',prefix:'นาง',firstName:'รุ้งรวิน',lastName:'สุขสันต์',fullName:'นางรุ้งรวิน  สุขสันต์',shortName:'รุ้งรวิน สุขสันต์',department:'สุขศึกษาและพลศึกษา',role:'regular',excluded:false},
  {id:'t106',prefix:'นางสาว',firstName:'ศิริพร',lastName:'พิพัฒน์อนุสรณ์',fullName:'นางสาวศิริพร พิพัฒน์อนุสรณ์',shortName:'ศิริพร พิพัฒน์อนุสรณ์',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t107',prefix:'นาง',firstName:'ปัญญรัสม์',lastName:'อยู่ยั่งยืน',fullName:'นางปัญญรัสม์  อยู่ยั่งยืน',shortName:'ปัญญรัสม์ อยู่ยั่งยืน',department:'สุขศึกษาและพลศึกษา',role:'regular',excluded:false},
  {id:'t108',prefix:'นางสาว',firstName:'ธมนพันน์',lastName:'วายุทรัพย์',fullName:'นางสาวธมนพันน์  วายุทรัพย์',shortName:'ธมนพันน์ วายุทรัพย์',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t109',prefix:'นางสาว',firstName:'สุรัตนา',lastName:'ฉัตรโพธิ์',fullName:'นางสาวสุรัตนา  ฉัตรโพธิ์',shortName:'สุรัตนา ฉัตรโพธิ์',department:'สุขศึกษาและพลศึกษา',role:'regular',excluded:false},
  {id:'t110',prefix:'นาย',firstName:'สมพร',lastName:'ปราบมะไลย',fullName:'นายสมพร  ปราบมะไลย',shortName:'สมพร ปราบมะไลย',department:'สุขศึกษาและพลศึกษา',role:'regular',excluded:false},
  {id:'t111',prefix:'นางสาว',firstName:'สมนึก',lastName:'บุญไทย',fullName:'นางสาวสมนึก  บุญไทย',shortName:'สมนึก บุญไทย',department:'สุขศึกษาและพลศึกษา',role:'regular',excluded:false},
  {id:'t112',prefix:'นาย',firstName:'จิรายุทธ์',lastName:'มะคต',fullName:'นายจิรายุทธ์  มะคต',shortName:'จิรายุทธ์ มะคต',department:'สุขศึกษาและพลศึกษา',role:'regular',excluded:false},
  {id:'t113',prefix:'นาย',firstName:'อัชฎาวุฒิ',lastName:'เขียนนา',fullName:'นายอัชฎาวุฒิ  เขียนนา',shortName:'อัชฎาวุฒิ เขียนนา',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t114',prefix:'นางสาว',firstName:'วารุณี',lastName:'จูดิษฐ์ประเสริฐ',fullName:'นางสาววารุณี  จูดิษฐ์ประเสริฐ',shortName:'วารุณี จูดิษฐ์ประเสริฐ',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t115',prefix:'นางสาว',firstName:'พัชรินทร์',lastName:'ใสสีสูบ',fullName:'นางสาวพัชรินทร์  ใสสีสูบ',shortName:'พัชรินทร์ ใสสีสูบ',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t116',prefix:'นางสาว',firstName:'ธัญญลักษณ์',lastName:'ตันแก้ว',fullName:'นางสาวธัญญลักษณ์  ตันแก้ว',shortName:'ธัญญลักษณ์ ตันแก้ว',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t117',prefix:'นางสาว',firstName:'พรนภา',lastName:'รอยประดิษฐ',fullName:'นางสาวพรนภา  รอยประดิษฐ',shortName:'พรนภา รอยประดิษฐ',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t118',prefix:'นางสาว',firstName:'วราภรณ์',lastName:'พูลทอง',fullName:'นางสาววราภรณ์  พูลทอง',shortName:'วราภรณ์ พูลทอง',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t119',prefix:'นางสาว',firstName:'ทิพย์จุติ',lastName:'แก้วอรัญญิก',fullName:'นางสาวทิพย์จุติ  แก้วอรัญญิก',shortName:'ทิพย์จุติ แก้วอรัญญิก',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t120',prefix:'นาย',firstName:'วิสุทธิ์โกศล',lastName:'อุ่นใจ',fullName:'นายวิสุทธิ์โกศล  อุ่นใจ',shortName:'วิสุทธิ์โกศล อุ่นใจ',department:'ศิลปะ',role:'regular',excluded:false},
  {id:'t121',prefix:'นางสาว',firstName:'อโณทัย',lastName:'แสงสว่าง',fullName:'นางสาวอโณทัย  แสงสว่าง',shortName:'อโณทัย แสงสว่าง',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t122',prefix:'นาย',firstName:'ชวลิต',lastName:'ทองอ่อน',fullName:'นายชวลิต  ทองอ่อน',shortName:'ชวลิต ทองอ่อน',department:'ศิลปะ',role:'regular',excluded:false},
  {id:'t123',prefix:'นาง',firstName:'อัญชลี',lastName:'สุ่มนิล',fullName:'นางอัญชลี  สุ่มนิล',shortName:'อัญชลี สุ่มนิล',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t124',prefix:'นางสาว',firstName:'ศิริลักษณ์',lastName:'สาลี',fullName:'นางสาวศิริลักษณ์  สาลี',shortName:'ศิริลักษณ์ สาลี',department:'ศิลปะ',role:'regular',excluded:false},
  {id:'t125',prefix:'นางสาว',firstName:'นราทิพย์',lastName:'ปิ่นนาค',fullName:'นางสาวนราทิพย์  ปิ่นนาค',shortName:'นราทิพย์ ปิ่นนาค',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t126',prefix:'นางสาว',firstName:'สุภาพร',lastName:'จันทร์อ้น',fullName:'นางสาวสุภาพร จันทร์อ้น',shortName:'สุภาพร จันทร์อ้น',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t127',prefix:'นางสาว',firstName:'จิราภรณ์',lastName:'รุทธการ',fullName:'นางสาวจิราภรณ์  รุทธการ',shortName:'จิราภรณ์ รุทธการ',department:'การงานอาชีพ',role:'regular',excluded:false},
  {id:'t128',prefix:'นาย',firstName:'พีรัสม์',lastName:'ทองประพันธ์',fullName:'นายพีรัสม์  ทองประพันธ์',shortName:'พีรัสม์ ทองประพันธ์',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t129',prefix:'นางสาว',firstName:'กรรณิการ์',lastName:'ทรัพย์สิน',fullName:'นางสาวกรรณิการ์  ทรัพย์สิน',shortName:'กรรณิการ์ ทรัพย์สิน',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t130',prefix:'นาย',firstName:'ฉัตรชัย',lastName:'พันธุ',fullName:'นายฉัตรชัย พันธุ',shortName:'ฉัตรชัย พันธุ',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t131',prefix:'นาย',firstName:'อาวรณ์',lastName:'คล้ายเนียม',fullName:'นายอาวรณ์  คล้ายเนียม',shortName:'อาวรณ์ คล้ายเนียม',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t132',prefix:'นางสาว',firstName:'สายวรุณ',lastName:'อ่อนแก้ว',fullName:'นางสาวสายวรุณ  อ่อนแก้ว',shortName:'สายวรุณ อ่อนแก้ว',department:'การงานอาชีพ',role:'regular',excluded:false},
  {id:'t133',prefix:'นางสาว',firstName:'วันเพ็ญ',lastName:'น้อยเล็ก',fullName:'นางสาววันเพ็ญ  น้อยเล็ก',shortName:'วันเพ็ญ น้อยเล็ก',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t134',prefix:'นางสาว',firstName:'อรรษิญาม์',lastName:'เกิดแดง',fullName:'นางสาวอรรษิญาม์  เกิดแดง',shortName:'อรรษิญาม์ เกิดแดง',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t135',prefix:'นางสาว',firstName:'สินจัย',lastName:'โฉมชัย',fullName:'นางสาวสินจัย  โฉมชัย',shortName:'สินจัย โฉมชัย',department:'การงานอาชีพ',role:'regular',excluded:false},
  {id:'t136',prefix:'นางสาว',firstName:'อภิญญา',lastName:'การภักดี',fullName:'นางสาวอภิญญา การภักดี',shortName:'อภิญญา การภักดี',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t137',prefix:'นางสาว',firstName:'จุฑามาส',lastName:'เทพวงษ์',fullName:'นางสาวจุฑามาส เทพวงษ์',shortName:'จุฑามาส เทพวงษ์',department:'การงานอาชีพ',role:'regular',excluded:false},
  {id:'t138',prefix:'นางสาว',firstName:'ฐาปนี',lastName:'ขุนปัญญา',fullName:'นางสาวฐาปนี ขุนปัญญา',shortName:'ฐาปนี ขุนปัญญา',department:'การงานอาชีพ',role:'regular',excluded:false},
  {id:'t139',prefix:'นางสาว',firstName:'ดวงนภา',lastName:'เจริญสุข',fullName:'นางสาวดวงนภา  เจริญสุข',shortName:'ดวงนภา เจริญสุข',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t140',prefix:'นางสาว',firstName:'พรชิตา',lastName:'เกิดพันธ์',fullName:'นางสาวพรชิตา เกิดพันธ์',shortName:'พรชิตา เกิดพันธ์',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t141',prefix:'นางสาว',firstName:'วรรณวิมล',lastName:'ไกรราม',fullName:'นางสาววรรณวิมล  ไกรราม',shortName:'วรรณวิมล ไกรราม',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t142',prefix:'นางสาว',firstName:'กลัญญุตา',lastName:'ก้องธีรสกุล',fullName:'นางสาวกลัญญุตา  ก้องธีรสกุล',shortName:'กลัญญุตา ก้องธีรสกุล',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t143',prefix:'นางสาว',firstName:'สุจิตรา',lastName:'ยศสมบัติ',fullName:'นางสาวสุจิตรา ยศสมบัติ',shortName:'สุจิตรา ยศสมบัติ',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t144',prefix:'นาย',firstName:'พงศ์ธณัช',lastName:'เทพไทยขาว',fullName:'นายพงศ์ธณัช เทพไทยขาว',shortName:'พงศ์ธณัช เทพไทยขาว',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t145',prefix:'นางสาว',firstName:'มณีรัตน์',lastName:'สาแช',fullName:'นางสาวมณีรัตน์ สาแช',shortName:'มณีรัตน์ สาแช',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t146',prefix:'นาย',firstName:'สหรัฐ',lastName:'ทองยัง',fullName:'นายสหรัฐ  ทองยัง',shortName:'สหรัฐ ทองยัง',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t147',prefix:'นางสาว',firstName:'เกศินี',lastName:'เชื้อนุ่น',fullName:'นางสาวเกศินี  เชื้อนุ่น',shortName:'เกศินี เชื้อนุ่น',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t148',prefix:'นาย',firstName:'สุริยพงศ์',lastName:'สุรินทร์',fullName:'นายสุริยพงศ์ สุรินทร์',shortName:'สุริยพงศ์ สุรินทร์',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t149',prefix:'นาย',firstName:'สราวุธ',lastName:'เต็งจงดี',fullName:'นายสราวุธ เต็งจงดี',shortName:'สราวุธ เต็งจงดี',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t150',prefix:'นางสาว',firstName:'กัณฑ์การณ์',lastName:'เกษสาคร',fullName:'นางสาวกัณฑ์การณ์  เกษสาคร',shortName:'กัณฑ์การณ์ เกษสาคร',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t151',prefix:'นางสาว',firstName:'ธัญวีร์',lastName:'มั่นทอง',fullName:'นางสาวธัญวีร์  มั่นทอง',shortName:'ธัญวีร์ มั่นทอง',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t152',prefix:'นางสาว',firstName:'ธนพร',lastName:'ขวัญดำ',fullName:'นางสาวธนพร ขวัญดำ',shortName:'ธนพร ขวัญดำ',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t153',prefix:'นางสาว',firstName:'เพชรรัตน์',lastName:'กัลยา',fullName:'นางสาวเพชรรัตน์  กัลยา',shortName:'เพชรรัตน์ กัลยา',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t154',prefix:'นาย',firstName:'ธนากร',lastName:'อริยะ',fullName:'นายธนากร  อริยะ',shortName:'ธนากร อริยะ',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t155',prefix:'นาย',firstName:'ธนาธิป',lastName:'จันทนิชย์',fullName:'นายธนาธิป  จันทนิชย์',shortName:'ธนาธิป จันทนิชย์',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t156',prefix:'นางสาว',firstName:'พีรยา',lastName:'ใจยืน',fullName:'นางสาวพีรยา  ใจยืน',shortName:'พีรยา ใจยืน',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t157',prefix:'นางสาว',firstName:'อนันตญา',lastName:'เชาวนนทปัญญา',fullName:'นางสาวอนันตญา  เชาวนนทปัญญา',shortName:'อนันตญา เชาวนนทปัญญา',department:'ภาษาต่างประเทศ',role:'regular',excluded:false},
  {id:'t158',prefix:'นางสาว',firstName:'อาริษา',lastName:'สุ่มทา',fullName:'นางสาวอาริษา  สุ่มทา',shortName:'อาริษา สุ่มทา',department:'วิทยาศาสตร์และเทคโนโลยี',role:'regular',excluded:false},
  {id:'t159',prefix:'นาย',firstName:'เจษฎา',lastName:'กิ่งมะลิ',fullName:'นายเจษฎา  กิ่งมะลิ',shortName:'เจษฎา กิ่งมะลิ',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t160',prefix:'นาย',firstName:'วชรพล',lastName:'ภู่ทองสุข',fullName:'นายวชรพล  ภู่ทองสุข',shortName:'วชรพล ภู่ทองสุข',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t161',prefix:'นางสาว',firstName:'นภัทร',lastName:'โพธิ์ชาธาร',fullName:'นางสาวนภัทร  โพธิ์ชาธาร',shortName:'นภัทร โพธิ์ชาธาร',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t162',prefix:'นาย',firstName:'ธนสาร',lastName:'กระต่ายทอง',fullName:'นายธนสาร  กระต่ายทอง',shortName:'ธนสาร กระต่ายทอง',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t163',prefix:'นางสาว',firstName:'ณัฐธิดา',lastName:'โตมี',fullName:'นางสาวณัฐธิดา  โตมี',shortName:'ณัฐธิดา โตมี',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t164',prefix:'นางสาว',firstName:'พัดชา',lastName:'วงค์เทศ',fullName:'นางสาวพัดชา  วงค์เทศ',shortName:'พัดชา วงค์เทศ',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t165',prefix:'นางสาว',firstName:'ปณาลี',lastName:'สังขวัฒน์',fullName:'นางสาวปณาลี  สังขวัฒน์',shortName:'ปณาลี สังขวัฒน์',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t166',prefix:'นาย',firstName:'วัชระ',lastName:'เที่ยงธรรม',fullName:'นายวัชระ เที่ยงธรรม',shortName:'วัชระ เที่ยงธรรม',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t167',prefix:'นาย',firstName:'ศักดิ์สยาม',lastName:'คงคาน้อย',fullName:'นายศักดิ์สยาม  คงคาน้อย',shortName:'ศักดิ์สยาม คงคาน้อย',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t168',prefix:'นาย',firstName:'มนตรี',lastName:'ม่วงทิม',fullName:'นายมนตรี  ม่วงทิม',shortName:'มนตรี ม่วงทิม',department:'การงานอาชีพ',role:'regular',excluded:false},
  {id:'t169',prefix:'นางสาว',firstName:'สมพงษ์',lastName:'โสมิตร',fullName:'นางสาวสมพงษ์  โสมิตร',shortName:'สมพงษ์ โสมิตร',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t170',prefix:'นาย',firstName:'ประสาน',lastName:'นกลอย',fullName:'นายประสาน  นกลอย',shortName:'ประสาน นกลอย',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t171',prefix:'นาย',firstName:'นัทธพงศ์',lastName:'ภู่ทองคำ',fullName:'นายนัทธพงศ์  ภู่ทองคำ',shortName:'นัทธพงศ์ ภู่ทองคำ',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t172',prefix:'นางสาว',firstName:'ฑิฆัมพร',lastName:'ก้อนทอง',fullName:'นางสาวฑิฆัมพร  ก้อนทอง',shortName:'ฑิฆัมพร ก้อนทอง',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t173',prefix:'นาย',firstName:'ทินภัทร',lastName:'เรืองหอม',fullName:'นายทินภัทร  เรืองหอม',shortName:'ทินภัทร เรืองหอม',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t174',prefix:'นาย',firstName:'มนัส',lastName:'จักสาร',fullName:'นายมนัส  จักสาร',shortName:'มนัส จักสาร',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t175',prefix:'นางสาว',firstName:'สุกัญญา',lastName:'ยมสาร',fullName:'นางสาวสุกัญญา  ยมสาร',shortName:'สุกัญญา ยมสาร',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t176',prefix:'นางสาว',firstName:'อารีรัตน์',lastName:'กลิ่นษร',fullName:'นางสาวอารีรัตน์  กลิ่นษร',shortName:'อารีรัตน์ กลิ่นษร',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t177',prefix:'นางสาว',firstName:'กนกกร',lastName:'ศึกษากิจ',fullName:'นางสาวกนกกร  ศึกษากิจ',shortName:'กนกกร ศึกษากิจ',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t178',prefix:'นางสาว',firstName:'มนธิรา',lastName:'กงสบุตร',fullName:'นางสาวมนธิรา  กงสบุตร',shortName:'มนธิรา กงสบุตร',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t179',prefix:'นางสาว',firstName:'นริญญา',lastName:'พุ่มเกตุ',fullName:'นางสาวนริญญา  พุ่มเกตุ',shortName:'นริญญา พุ่มเกตุ',department:'สังคมศึกษา',role:'regular',excluded:false},
  {id:'t180',prefix:'นาง',firstName:'น้ำค้าง',lastName:'สุตวานนท์',fullName:'นางน้ำค้าง  สุตวานนท์',shortName:'น้ำค้าง สุตวานนท์',department:'กิจกรรมพัฒนาผู้เรียน',role:'regular',excluded:false},
  {id:'t181',prefix:'นางสาว',firstName:'กันย์สุดา',lastName:'นะสิตะ',fullName:'นางสาวกันย์สุดา  นะสิตะ',shortName:'กันย์สุดา นะสิตะ',department:'สังคมศึกษา',role:'regular',excluded:false}];

    // 6 buildings × 4 floors × 8 rooms = 192 rooms
    const rooms=[];
    for(let b=1;b<=6;b++){
      for(let f=1;f<=4;f++){
        for(let r=1;r<=8;r++){
          rooms.push({
            id:`b${b}f${f}r${r}`,
            buildingNum:b,building:`อาคาร ${b}`,
            floorNum:f,floor:`ชั้น ${f}`,
            roomNum:r,number:String(f*100+r),
            floorKey:`b${b}f${f}`,
            active:b<=2,
            sessions:'full',
          });
        }
      }
    }

    const days=Array.from({length:7},(_,i)=>{
      const d=new Date('2026-06-01T00:00:00');d.setDate(d.getDate()+i);
      const ds=d.toISOString().split('T')[0];
      return{id:`d${i+1}`,date:ds,...formatDate(ds)};
    });

    return{teachers,rooms,days};
  }

  function autoAssign(teachers,rooms,days,suppPerFloor=2){
    const active=teachers.filter(t=>!t.excluded);
    if(!active.length)return{schedule:{},load:{}};
    const regulars=active.filter(t=>t.role==='regular');
    const supps=active.filter(t=>t.role==='supplementary');
    const shifts=days.flatMap(day=>[
      {key:`${day.id}_morning`,dayId:day.id,day,period:'morning'},
      {key:`${day.id}_afternoon`,dayId:day.id,day,period:'afternoon'},
    ]);
    const load=Object.fromEntries(active.map(t=>[t.id,0]));
    function pickLeast(pool,used){
      return pool.filter(t=>!used.has(t.id)).sort((a,b)=>load[a.id]-load[b.id])[0]||null;
    }
    const schedule={};
    for(const shift of shifts){
      const used=new Set();
      // merge per-day roomConfig overrides
      const dayRooms=rooms.map(r=>{const ov=shift.day.roomConfig?.[r.id];return ov?{...r,...ov}:r;});
      const periodRooms=dayRooms.filter(r=>r.active&&(r.sessions==='full'||r.sessions===shift.period));
      const periodFloors=[...new Set(periodRooms.map(r=>r.floorKey))];
      const entry={dayId:shift.dayId,period:shift.period,rooms:{},supplementary:{}};
      for(const room of periodRooms){
        const t=pickLeast(regulars,used)||pickLeast(active,used);
        if(t){entry.rooms[room.id]=t.id;load[t.id]++;used.add(t.id);}
      }
      const suppPool=supps.length>=suppPerFloor?supps:active;
      for(const floorKey of periodFloors){
        entry.supplementary[floorKey]=[];
        for(let i=0;i<suppPerFloor;i++){
          const t=pickLeast(suppPool,used)||pickLeast(active,used);
          if(t){entry.supplementary[floorKey].push(t.id);load[t.id]++;used.add(t.id);}
        }
      }
      schedule[shift.key]=entry;
    }
    return{schedule,load};
  }

  function parseTeachersCSV(text){
    const lines=text.trim().split('\n');
    const start=lines[0].includes('คำนำหน้า')||lines[0].includes('prefix')?1:0;
    return lines.slice(start).map((line,i)=>{
      const[prefix='นาย',firstName='',lastName='',department='ไม่ระบุ',roleRaw='']=line.split(',').map(s=>s.trim().replace(/^["']|["']$/g,''));
      if(!firstName)return null;
      return{id:`csv_${Date.now()}_${i}`,prefix,firstName,lastName,
        fullName:`${prefix}${firstName} ${lastName}`,shortName:`${firstName} ${lastName}`,
        department,role:roleRaw.includes('เสริม')||roleRaw==='supplementary'?'supplementary':'regular',excluded:false};
    }).filter(Boolean);
  }

  window.generateDemoData=generateDemoData;
  window.autoAssign=autoAssign;
  window.parseTeachersCSV=parseTeachersCSV;
  window.formatDate=formatDate;
})();



