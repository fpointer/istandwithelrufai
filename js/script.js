


let castFile = null;
$(window).scroll(function(){
    $(".slideanim").each(function(){
        var pos = $(this).offset().top;

        var wintop = $(window).scrollTop();
        if (pos < wintop + 600) {
            $(this).addClass("slide");
        }
    })
});
$(window).scroll(function(){
    $(".slideanim2").each(function(){
        var pos = $(this).offset().top;

        var wintop = $(window).scrollTop();
        if (pos < wintop + 600) {
            $(this).addClass("slide2");
        }
    })
});
$(window).scroll(function(){
    $(".slideanim3").each(function(){
        var pos = $(this).offset().top;

        var wintop = $(window).scrollTop();
        if (pos < wintop + 600) {
            $(this).addClass("slide3");
        }
    })
});

console.log('hello Louis');
let user_image = document.getElementById('user-img');
user_image.style.display = 'none';





$('#downloaderImage').click(function(){
    
    var node = document.getElementById('identity');
    domtoimage.toJpeg(node, {
        quality: 1.0,
        width: node.clientWidth * 10,
        height: node.clientHeight * 10,
        style: {
            'transform': 'scale(10)',
            'transform-origin': '0% 0%',
            'border':'none',
            'border':'0',
            'border-width':'0',
        }
    })
    .then(function (dataUrl) {
        // console.log(dataUrl);
        
        var link = document.createElement('a');
        link.download = 'poster.jpeg';
        link.href = dataUrl;
        link.click();
    });
    // domtoimage.toBlob(document.getElementById('identity'))
    // .then(function (blob) {
    //     window.saveAs(blob, 'my-node.png');
    // });
});

$('#btnUpload').click(function(){
    document.getElementById('img').click();
});

$('#WhatsappShare, #TwitterShare, #FacebooShare').click(function(){
    console.log(castFile);
    navigator.share({
        'files': navigator.canShare({ files: document.getElementById('img').files }) ? document.getElementById('img').files : null,
        'title': 'I am moving forward with Dattijo',
        'text': 'share with others',
        'url': 'http://www.dattijo.com'
      }).then(function() {
        console.log('Successful share');
      }).catch(function(error) {
        console.log('Error sharing:', error)
      });
});



// window.plugins.socialsharing.share(  
//     "j",  
//     "kjkj",  
//     "ioi",  
//     [function(result) {alert('success'); console.log(result)}],  
//     [function(result) {alert('error'); console.log(result)}]); 

// function imgSelected(){
//     user_image.src = window.URL.createObjectURL(this.files[0]);
//     user_image.display = 'block';
//     console.log(this.files, 'hello');
// }