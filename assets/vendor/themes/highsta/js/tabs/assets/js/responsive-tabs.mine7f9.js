//  Responsive Tabs v1.0, Copyright 2014, Joe Mottershaw, https://github.com/joemottershaw/
//  =======================================================================================

function jQueryTabs() {
    jQuery(".tabs").each(function() {
        jQuery(".tabs-panel").not(":first").hide(), jQuery("li", this).removeClass("active"), jQuery("li:first-child", this).addClass("active"), jQuery(".tabs-panel:first-child").show(), jQuery("li", this).click(function(t) {
            var i = jQuery("a", this).attr("href");
            jQuery(this).siblings().removeClass("active"), jQuery(this).addClass("active"), jQuery(i).siblings().hide(), jQuery(i).fadeIn(400), t.preventDefault()
        }), jQuery(window).width() < 100 && jQuery(".tabs-panel").show()
    })
}
jQuery(document).ready(function() {
    jQueryTabs(), jQuery(".tabs li a").each(function() {
        var t = jQuery(this).attr("href"),
            i = jQuery(this).html();
        jQuery(t + " .tab-title").prepend("<p><strong>" + i + "</strong></p>")
    })
}), jQuery(window).resize(function() {
    jQueryTabs()
});


function jQueryTabs2() {
    jQuery(".tabs2").each(function() {
        jQuery(".tabs-panel2").not(":first").hide(), jQuery("li", this).removeClass("active"), jQuery("li:first-child", this).addClass("active"), jQuery(".tabs-panel:first-child").show(), jQuery("li", this).click(function(t) {
            var i = jQuery("a", this).attr("href");
            jQuery(this).siblings().removeClass("active"), jQuery(this).addClass("active"), jQuery(i).siblings().hide(), jQuery(i).fadeIn(400), t.preventDefault()
        }), jQuery(window).width() < 100 && jQuery(".tabs-panel2").show()
    })
}
jQuery(document).ready(function() {
    jQueryTabs2(), jQuery(".tabs2 li a").each(function() {
        var t = jQuery(this).attr("href"),
            i = jQuery(this).html();
        jQuery(t + " .tab-title2").prepend("<p><strong>" + i + "</strong></p>")
    })
}), jQuery(window).resize(function() {
    jQueryTabs2()
});

function jQueryTabs3() {
    jQuery(".tabs3").each(function() {
        jQuery(".tabs-panel3").not(":first").hide(), jQuery("li", this).removeClass("active"), jQuery("li:first-child", this).addClass("active"), jQuery(".tabs-panel:first-child").show(), jQuery("li", this).click(function(t) {
            var i = jQuery("a", this).attr("href");
            jQuery(this).siblings().removeClass("active"), jQuery(this).addClass("active"), jQuery(i).siblings().hide(), jQuery(i).fadeIn(400), t.preventDefault()
        }), jQuery(window).width() < 100 && jQuery(".tabs-panel3").show()
    })
}
jQuery(document).ready(function() {
    jQueryTabs3(), jQuery(".tabs3 li a").each(function() {
        var t = jQuery(this).attr("href"),
            i = jQuery(this).html();
        jQuery(t + " .tab-title3").prepend("<p><strong>" + i + "</strong></p>")
    })
}), jQuery(window).resize(function() {
    jQueryTabs3()
});


function jQueryTabs5() {
    jQuery(".tabs5").each(function() {
        jQuery(".tabs-panel5").not(":first").hide(), jQuery("li", this).removeClass("active"), jQuery("li:first-child", this).addClass("active"), jQuery(".tabs-panel:first-child").show(), jQuery("li", this).click(function(t) {
            var i = jQuery("a", this).attr("href");
            jQuery(this).siblings().removeClass("active"), jQuery(this).addClass("active"), jQuery(i).siblings().hide(), jQuery(i).fadeIn(400), t.preventDefault()
        }), jQuery(window).width() < 100 && jQuery(".tabs-panel5").show()
    })
}
jQuery(document).ready(function() {
    jQueryTabs5(), jQuery(".tabs5 li a").each(function() {
        var t = jQuery(this).attr("href"),
            i = jQuery(this).html();
        jQuery(t + " .tab-title3").prepend("<p><strong>" + i + "</strong></p>")
    })
}), jQuery(window).resize(function() {
    jQueryTabs5()
});

function jQueryTabs6() {
    jQuery(".tabs6").each(function() {
        jQuery(".tabs-pane16").not(":first").hide(), jQuery("li", this).removeClass("active"), jQuery("li:first-child", this).addClass("active"), jQuery(".tabs-panel:first-child").show(), jQuery("li", this).click(function(t) {
            var i = jQuery("a", this).attr("href");
            jQuery(this).siblings().removeClass("active"), jQuery(this).addClass("active"), jQuery(i).siblings().hide(), jQuery(i).fadeIn(400), t.preventDefault()
        }), jQuery(window).width() < 100 && jQuery(".tabs-pane16").show()
    })
}
jQuery(document).ready(function() {
    jQueryTabs6(), jQuery(".tabs6 li a").each(function() {
        var t = jQuery(this).attr("href"),
            i = jQuery(this).html();
        jQuery(t + " .tab-title3").prepend("<p><strong>" + i + "</strong></p>")
    })
}), jQuery(window).resize(function() {
    jQueryTabs6()
});

function jQueryTabs7() {
    jQuery(".tabs7").each(function() {
        jQuery(".tabs-panel7").not(":first").hide(), jQuery("li", this).removeClass("active"), jQuery("li:first-child", this).addClass("active"), jQuery(".tabs-panel:first-child").show(), jQuery("li", this).click(function(t) {
            var i = jQuery("a", this).attr("href");
            jQuery(this).siblings().removeClass("active"), jQuery(this).addClass("active"), jQuery(i).siblings().hide(), jQuery(i).fadeIn(400), t.preventDefault()
        }), jQuery(window).width() < 100 && jQuery(".tabs-panel7").show()
    })
}
jQuery(document).ready(function() {
    jQueryTabs7(), jQuery(".tabs7 li a").each(function() {
        var t = jQuery(this).attr("href"),
            i = jQuery(this).html();
        jQuery(t + " .tab-title3").prepend("<p><strong>" + i + "</strong></p>")
    })
}), jQuery(window).resize(function() {
    jQueryTabs7()
});