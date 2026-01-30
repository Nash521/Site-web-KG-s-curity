jQuery(document).ready(function() {
    initTopButton();
});

function initTopButton() {
    var $ = jQuery;
    $("#back-top").hide();
    jQuery(function() {
        $(window).scroll(function() {
            if ($(this).scrollTop() > 0) {
                $('#back-top').fadeIn();
            } else {
                $('#back-top').fadeOut();
            }
        });
        $('#back-top a').on(function() {
            $('body,html').animate({
                scrollTop: 0
            }, 300);
            return false;
        });
    });
};
var headerView = function() {
    var scroll = jQuery(window).scrollTop();
    if (scroll <= 0) {
        jQuery("body").removeClass("compact");
    } else {
        jQuery("body").addClass("compact");
    }
}
headerView();
jQuery(window).scroll(function() {
    headerView();
});