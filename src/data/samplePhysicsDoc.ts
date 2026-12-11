import type { StudyDocument, Question, StudyState } from '../types/mindo';
export const physicsDoc: StudyDocument = {
 id:'physics', title:'Điện từ học & Cảm ứng điện từ',subject:'Vật lý đại cương',description:'Giáo trình Vật lý Đại cương – Chương 3',pageCount:32,color:'teal',
 sections:[
 {id:'field',title:'Điện trường & từ trường',subtitle:'Nền tảng của điện từ học',minutes:8,objective:'Phân biệt điện trường, từ trường và mô tả lực tác dụng lên điện tích.',terms:['Điện trường','Từ trường','Lực Lorentz'],completed:true,paragraphs:[
 'Điện từ học nghiên cứu mối liên hệ giữa điện tích, dòng điện và các trường do chúng tạo ra. Từ chiếc la bàn chỉ hướng đến động cơ điện trong cuộc sống, các hiện tượng này đều bắt nguồn từ tương tác điện từ.',
 'Điện trường là môi trường vật chất bao quanh điện tích, tác dụng lực lên các điện tích khác đặt trong nó. Vectơ cường độ điện trường tại một điểm được xác định bằng lực điện tác dụng lên một đơn vị điện tích thử dương.',
 'Từ trường được sinh ra bởi điện tích chuyển động hoặc dòng điện. Khác với lực điện, lực từ chỉ tác dụng lên điện tích đang chuyển động và luôn vuông góc với vận tốc của nó. Tổng hợp lực điện và lực từ được gọi là lực Lorentz.',
 'Khi một điện tích chuyển động trong từ trường đều và vận tốc vuông góc với đường sức từ, lực từ đóng vai trò lực hướng tâm. Điện tích chuyển động tròn đều, còn động năng không đổi vì lực từ không sinh công.'
 ],formula:'\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})',symbols:'F: lực Lorentz (N); q: điện tích (C); E: điện trường (V/m); v: vận tốc (m/s); B: cảm ứng từ (T).'},
 {id:'ampere',title:'Định luật Ampère',subtitle:'Dòng điện tạo ra từ trường như thế nào?',minutes:10,objective:'Vận dụng định luật Ampère để xác định từ trường của dòng điện có tính đối xứng.',terms:['Lưu số','Đường sức từ','Độ từ thẩm'],completed:false,paragraphs:[
 'Ở phần trước, chúng ta đã thấy rằng dòng điện tạo ra từ trường. Nhưng làm thế nào để xác định độ lớn của từ trường ấy? Định luật Ampère cho chúng ta một cách tiếp cận thanh lịch thông qua tính đối xứng.',
 'Định luật Ampère phát biểu: lưu số của vectơ cảm ứng từ dọc theo một đường cong kín bằng tích của độ từ thẩm chân không và tổng đại số cường độ dòng điện xuyên qua mặt giới hạn bởi đường cong đó.',
 'Hãy hình dung các đường sức từ như những vòng tròn đồng tâm bao quanh một dây dẫn thẳng. Càng xa dây dẫn, các đường sức càng thưa và từ trường càng yếu. Quy tắc nắm tay phải giúp xác định chiều của từ trường: ngón cái chỉ chiều dòng điện, các ngón còn lại chỉ chiều đường sức.',
 'Để áp dụng, ta chọn một đường Ampère có dạng phù hợp với tính đối xứng của hệ. Với dây dẫn thẳng dài vô hạn, đường tròn tâm nằm trên dây là lựa chọn tự nhiên. Trên đường này, độ lớn cảm ứng từ không đổi và vectơ cảm ứng từ tiếp tuyến với đường tròn.',
 'Trong chân không, với dòng điện không đổi, từ trường cách dây dẫn thẳng dài một khoảng r có độ lớn B = μ₀I/(2πr). Kết quả cho thấy khi khoảng cách tăng gấp đôi, cảm ứng từ giảm một nửa. Đây là cơ sở để thiết kế cuộn dây và nam châm điện.'
 ],formula:'\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{qua mặt}}',symbols:'B: vectơ cảm ứng từ (T); dl: phần tử đường đi (m); μ₀: độ từ thẩm chân không; I: tổng dòng điện xuyên qua mặt (A).'},
 {id:'faraday',title:'Cảm ứng điện từ',subtitle:'Từ trường biến thiên tạo ra dòng điện',minutes:12,objective:'Giải thích định luật Faraday và xác định chiều dòng điện cảm ứng theo định luật Lenz.',terms:['Từ thông','Suất điện động','Định luật Lenz'],completed:false,paragraphs:[
 'Năm 1831, Michael Faraday khám phá ra rằng từ trường biến thiên có thể sinh ra dòng điện. Khi đưa một thanh nam châm lại gần cuộn dây kín, kim điện kế lệch; giữ nam châm đứng yên thì kim trở về vị trí không.',
 'Từ thông qua một mặt là đại lượng mô tả số đường sức từ xuyên qua mặt đó. Nó phụ thuộc vào độ lớn cảm ứng từ, diện tích mặt và góc giữa vectơ cảm ứng từ với pháp tuyến của mặt.',
 'Định luật Faraday cho biết suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông. Dấu âm thể hiện định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra chống lại sự biến thiên từ thông ban đầu.',
 'Ví dụ, khi đưa cực Bắc của nam châm tiến vào cuộn dây, dòng điện cảm ứng tạo ra một cực Bắc ở phía đối diện nam châm để cản trở chuyển động. Điều này phù hợp với nguyên lý bảo toàn năng lượng: ta phải thực hiện công để duy trì chuyển động.'
 ],formula:'\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}, \\qquad \\Phi_B = \\int_S \\vec{B} \\cdot d\\vec{S}',symbols:'ℰ: suất điện động cảm ứng (V); N: số vòng dây; ΦB: từ thông (Wb); t: thời gian (s).'},
 {id:'application',title:'Ứng dụng & bài tập',subtitle:'Kết nối kiến thức với thế giới thực',minutes:10,objective:'Vận dụng kiến thức điện từ để giải thích máy phát điện, sạc không dây và giải bài tập.',terms:['Máy phát điện','Dòng điện xoáy','Sạc không dây'],completed:false,paragraphs:[
 'Máy phát điện biến cơ năng thành điện năng dựa trên hiện tượng cảm ứng điện từ. Khi cuộn dây quay trong từ trường, từ thông qua cuộn dây biến thiên tuần hoàn và tạo ra suất điện động xoay chiều.',
 'Sạc không dây sử dụng hai cuộn dây: dòng điện xoay chiều trong cuộn sơ cấp tạo ra từ trường biến thiên, gây ra suất điện động cảm ứng trong cuộn thứ cấp. Khoảng cách và sự thẳng hàng của hai cuộn dây ảnh hưởng rõ rệt đến hiệu suất truyền năng lượng.',
 'Bài tập: một cuộn dây gồm 100 vòng có từ thông qua mỗi vòng giảm từ 0,02 Wb xuống 0 trong 0,1 s. Theo định luật Faraday, độ lớn suất điện động cảm ứng trung bình là 100 × 0,02 / 0,1 = 20 V.',
 'Liên hệ với cơ học: theo định luật Newton F = ma, lực điện từ có thể làm vật thay đổi vận tốc. Trong động cơ điện, lực từ tác dụng lên dòng điện tạo mômen quay. Trong máy phát điện, chuyển động cơ học tạo ra điện năng.'
 ],formula:'F = ma \\qquad |\\mathcal{E}_{\\text{tb}}| = N\\frac{|\\Delta\\Phi_B|}{\\Delta t}',symbols:'F: hợp lực (N); m: khối lượng (kg); a: gia tốc (m/s²); ΔΦB: độ biến thiên từ thông (Wb).'}]
};
export const questions: Question[] = [
{id:'q1',sectionId:'ampere',question:'Khi tăng khoảng cách từ một điểm đến dây dẫn thẳng dài lên 2 lần, cảm ứng từ tại điểm đó thay đổi thế nào?',options:['Tăng 2 lần','Giảm 2 lần','Giảm 4 lần','Không thay đổi'],answer:1,explanation:'Với dây dẫn thẳng dài, B = μ₀I/(2πr). Cảm ứng từ tỉ lệ nghịch với khoảng cách r, nên khi r tăng 2 lần thì B giảm 2 lần.'},
{id:'q2',sectionId:'faraday',question:'Dấu âm trong định luật Faraday thể hiện điều gì?',options:['Suất điện động luôn âm','Từ trường luôn giảm','Dòng cảm ứng chống lại sự biến thiên từ thông','Điện trở của cuộn dây'],answer:2,explanation:'Đó là định luật Lenz: từ trường của dòng điện cảm ứng chống lại sự biến thiên từ thông đã sinh ra nó, phù hợp với bảo toàn năng lượng.'},
{id:'q3',sectionId:'field',question:'Lực từ tác dụng lên một điện tích chuyển động có đặc điểm nào?',options:['Luôn cùng chiều vận tốc','Luôn vuông góc với vận tốc','Luôn làm tăng động năng','Chỉ phụ thuộc điện trường'],answer:1,explanation:'Lực từ q(v × B) vuông góc với vận tốc. Vì vậy lực từ không sinh công và không làm thay đổi động năng.'}
];
export const initialState: StudyState = {documents:[physicsDoc],currentDocId:'physics',currentSectionId:'ampere',notes:[],formulas:[{id:'lorentz',docId:'physics',sectionId:'field',formula:physicsDoc.sections[0].formula!,title:'Lực Lorentz',symbols:physicsDoc.sections[0].symbols!}],ratings:{},missed:[],dark:false,activity:[]};
export const termDefinitions: Record<string,string> = {
 'Điện trường':'Trường bao quanh điện tích, tác dụng lực điện lên điện tích khác. Cường độ điện trường E = F/q, đơn vị V/m.',
 'Từ trường':'Trường do điện tích chuyển động hoặc dòng điện tạo ra, tác dụng lực từ lên điện tích chuyển động. Đặc trưng bởi vectơ cảm ứng từ B (T).',
 'Lực Lorentz':'Tổng hợp lực điện và lực từ tác dụng lên điện tích: F = q(E + v × B). Thành phần lực từ vuông góc với vận tốc.',
 'Lưu số':'Tích phân thành phần tiếp tuyến của một trường vectơ dọc theo đường cong kín. Trong định luật Ampère: ∮B·dl = μ₀I.',
 'Đường sức từ':'Đường cong có tiếp tuyến tại mỗi điểm trùng với hướng cảm ứng từ. Đường sức từ là các đường khép kín, không cắt nhau.',
 'Độ từ thẩm':'Đại lượng đặc trưng cho đáp ứng từ của môi trường. Độ từ thẩm chân không μ₀ xấp xỉ 4π × 10⁻⁷ H/m.',
 'Từ thông':'Đại lượng đo từ trường xuyên qua một mặt: Φ = ∫B·dS. Với từ trường đều và mặt phẳng: Φ = BS cos α. Đơn vị Wb.',
 'Suất điện động':'Năng lượng cung cấp trên một đơn vị điện tích. Suất điện động cảm ứng xuất hiện khi từ thông biến thiên: ℰ = −N dΦ/dt, đơn vị V.',
 'Định luật Lenz':'Chiều dòng điện cảm ứng tạo ra từ trường chống lại sự biến thiên từ thông đã sinh ra dòng điện đó, phù hợp với bảo toàn năng lượng.',
 'Máy phát điện':'Thiết bị biến cơ năng thành điện năng. Chuyển động tương đối giữa cuộn dây và từ trường làm từ thông biến thiên, sinh ra suất điện động.',
 'Dòng điện xoáy':'Dòng điện cảm ứng chạy theo những đường khép kín trong khối vật dẫn khi từ thông biến thiên. Có thể gây tỏa nhiệt và lực cản từ.',
 'Sạc không dây':'Truyền năng lượng bằng cảm ứng điện từ giữa hai cuộn dây. Dòng xoay chiều ở cuộn sơ cấp gây ra suất điện động tại cuộn thứ cấp.'
};
