
jQuery(document).ready(function($) { 
	var col2 = $('.blog_post.small-blog');
    for(var i = 0; i < col2.length; i+=2) {
      col2.slice(i, i+2).wrapAll('<div class="row"></div>');
    }
    $('.content-small > .row').last().addClass('demo-brg');
});
jQuery(document).ready(function($){
	$('.blog_post.large-blog').last().addClass('demo-brg');
	$('.menu-main-hightsta .navbar-nav .yamm-fw.dropdown>ul>li').attr('class','col-sm-6 col-md-3 list-unstyled');
	$('.yamm-fw.dropdown >ul.dropdown-menu').each(function(){
	    for(var a = 0; a < $(this).find('.col-sm-6.col-md-3.list-unstyled').length; a+=3) {
	      $(this).find('.col-sm-6.col-md-3.list-unstyled').slice(a, a+3).wrapAll('<li><div class="yamm-content"><div class="row"></div></div></li>');
	    }
	    $(this).find('.col-sm-6.col-md-3.list-unstyled').last().addClass('last');
	});
	$('.list-unstyled>ul.dropdown-menu').attr('class','');
	$('.title-p .yamm-content .list-unstyled').each(function(){
		var bc = $(this).find('>a').html();
		var abc = '<p>'+bc+'</p>';
		$(this).find('>a').remove();
		$(this).find('>ul').before(abc);
	});
	$('.caret-icon .list-unstyled>ul a').each(function(){
		var ht = '<i class="fa fa-caret-right"></i>'+$(this).html();
		$(this).html(ht);
	});
	$('.angle-icon .list-unstyled>ul a').each(function(){
		var ha = '<i class="fa fa-angle-right"></i>'+$(this).html();
		$(this).html(ha);
	});
	$('.search-click a').each(function(){
		$(this).html('<i class="fa fa-search secbt"></i>');
		$(this).attr({'data-overlay-trigger': "one", href: "#"});
	});
	$('.js-add-bg').each(function(){
		if( $(this).find('.data_bg').attr('data-bg') == undefined || $(this).find('.data_bg').attr('data-bg') == ''){
		}else{
			var data_bg = 'background-image:url("'+$(this).find('.data_bg').attr('data-bg')+'");';
			$(this).attr('style',data_bg);
		}
		$(this).find('.data_bg').hide();
		
	});
	$('.page-user .login-form .form-item-name label').before().html('<i class="fa fa-user"></i> Username / Email');
	$('.page-user .login-form .form-item-pass label').before().html('<i class="fa fa-lock"></i> Password');
	$('.newsletter-code form input[type=email]').attr('placeholder','Please enter your email...');
	$('.blogs-news .two_third_less .box01').attr('class','box03');
	$('.blogs-news .choose-blog .box01').attr('class','box02');
	$('.child-3>div:nth-child(3)>.box').addClass('active');
	$('.child-3 .owl-item:nth-child(3) .box').addClass('active');
	$('.child-2>div:nth-child(2)>.box').addClass('active');
	$('.style-12 .one_third:nth-child(2) >div').attr('class','contentbox highlight');
	$('.musicband-class > a').each(function(){
		var t = $(this).attr('name');
		$(this).attr('data-scroll',t);
		$(this).attr('href','#');
	});
	$('.musicband-social a.social ').each(function(){
		var a = '<i class="fa '+$(this).attr('name')+'"></i>';
		$(this).html('');
		$(this).append(a);
	});
	$('.add-data-anchor').each(function(){
	    var i = $(this).attr('id');
	    $(this).attr('data-anchor', i);
	});
	$('.add-map').each(function(){
		var map = $(this).attr('data-map');
		$(this).append('<iframe class="google-map" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="'+map+'"></iframe>');
	});
	$('.icon-cart>a').html('');
	var data_in_count = $('.shopping-cart-block .cart-icon').attr('data-in-cart');
	$('.icon-cart>a').append(data_in_count);
	$('.icon-cart>a').append('<i class="fa fa-shopping-cart"></i>');
	$('.item-active-trail-lbs>a').addClass('active');
	$('.hide.yes').each(function(){
		var data_item = $(this).attr('data-front');
		$('.home-main-menu>a').addClass(data_item);
	});

});

// <div class="data_bg" data-bg="<?php print base_path().drupal_get_path('theme','highsta'); ?>/images/"></div>