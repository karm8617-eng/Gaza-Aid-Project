// 1. تعريف مصفوفة البيانات (متطلب: Arrays)
const aidItems = [
    { name: "طرد غذائي", location: "دير البلح", icon: "fa-box" },
    { name: "مياه صالحة", location: "خانيونس", icon: "fa-tint" },
    { name: "أدوية طارئة", location: "شمال غزة", icon: "fa-medkit" }
];

$(document).ready(function() {
    let htmlContent = "";

    // 2. استخدام Loop لعرض البيانات (متطلب: Loops)
    aidItems.forEach(item => {
        htmlContent += `
            <div class="col-md-4 mb-4">
                <div class="card shadow-sm p-3 text-center">
                    <i class="fas ${item.icon} fa-3x text-primary mb-2"></i>
                    <h3>${item.name}</h3>
                    <p>المنطقة: ${item.location}</p>
                </div>
            </div>`;
    });

    // 3. إضافة البيانات للصفحة (DOM Manipulation)
    $('#aid-container').html(htmlContent);

    // 4. تأثير حركي عند الضغط (متطلب: jQuery Effect)
    $('#btn-show').click(function() {
        $('#aid-container').fadeToggle("slow");
    });
});// معالجة وإرسال النموذج (Form Validation)
$('#aidForm').submit(function(e) {
    e.preventDefault(); // منع الصفحة من إعادة التحميل
    
    const name = $('#userName').val();
    const phone = $('#userPhone').val();

    if(name.length < 3) {
        $('#formFeedback').html('<p class="text-danger">يرجى إدخال اسم صحيح</p>');
    } else {
        $('#formFeedback').html('<p class="text-success">شكراً لك ' + name + '، سيتم التواصل معك قريباً.</p>');
        $(this).trigger("reset"); // مسح البيانات بعد الإرسال
    }
});