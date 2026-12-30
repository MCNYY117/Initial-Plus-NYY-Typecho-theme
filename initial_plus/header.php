<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<!DOCTYPE html>
<html>
<head>
<meta charset="<?php $this->options->charset(); ?>" />
<meta http-equiv="X-UA-Compatible" content="IE=edge" />
<?php if ($this->options->scalable): ?>
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no" />
<?php else: ?>
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=2, user-scalable=yes" />
<?php endif; ?>
<?php if ($this->options->favicon): ?>
<link rel="shortcut icon" href="<?php $this->options->favicon(); ?>" />
<?php endif; ?>
<title><?php $this->archiveTitle(array(
'category'  =>  _t('分类 %s 下的文章'),
'search'    =>  _t('包含关键字 %s 的文章'),
'tag'       =>  _t('标签 %s 下的文章'),
'date'      =>  _t('在 %s 发布的文章'),
'author'    =>  _t('作者 %s 发布的文章')
), '', ' - '); ?><?php $this->options->title(); if ($this->is('index') && $this->options->subTitle): ?> - <?php $this->options->subTitle(); endif; ?></title>
<?php $this->header('generator=&template=&pingback=&xmlrpc=&wlw=&commentReply=&rss1=&rss2=&antiSpam=&atom='); ?>
<?php if ($this->options->sitenocolr): ?>
<style>html{filter: grayscale(100%);-webkit-filter: grayscale(100%);-moz-filter: grayscale(100%);-ms-filter: grayscale(100%);-o-filter: grayscale(100%);filter: url("data:image/svg+xml;utf8,#grayscale");filter: progid:DXImageTransform.Microsoft.BasicImage(grayscale=1);-webkit-filter: grayscale(1);}</style>
<?php endif; ?>
<link rel="stylesheet" href="<?php skinUrl('jscss/','.css'); ?>" id="<?php skinUrl('','','id'); ?>" />
<?php if (!empty($this->options->skinoptions) && in_array('radius', $this->options->skinoptions)): ?>
<link rel="stylesheet" href="<?php cjUrl('jscss/style-border-radius.css'); ?>" />
<?php endif; ?>
<link rel="stylesheet" href="<?php cjUrl('jscss/font/iconfont.css'); ?>">
<link rel="stylesheet" href="<?php cjUrl('jscss/ambience.css'); ?>">
<link rel="stylesheet" href="<?php cjUrl('jscss/reading.css'); ?>">
<?php if ($this->options->prism): ?>
<link rel="stylesheet" href="<?php cjUrl('jscss/prism.css'); ?>" />
<?php endif; ?>
<?php if ($this->options->fancybox): ?>
<link rel="stylesheet" href="<?php getCdnResource('fancybox_css'); ?>" />
<?php endif; ?>
<?php if ($this->options->CustomCss): ?>
<style><?php $this->options->CustomCss(); ?></style>
<?php endif; ?>
<script>
(function () {
    var fallbackUrl = <?php echo json_encode(initialPlusAvatarAsset('avatar-default.png'), JSON_HEX_TAG | JSON_HEX_AMP); ?>;
    document.addEventListener('error', function (event) {
        var image = event.target;
        if (!(image instanceof HTMLImageElement) || !image.matches('img.widget-avatar, .comment-author img.avatar')) {
            return;
        }
        if (image.dataset.avatarFallback || image.src === fallbackUrl) {
            return;
        }
        image.dataset.avatarFallback = '1';
        image.removeAttribute('srcset');
        image.removeAttribute('sizes');
        image.src = fallbackUrl;
    }, true);
})();
</script>
</head>
<body id="stylebg" <?php if ($this->options->HeadFixed): ?>class="head-fixed"<?php endif; ?> style="background-image:url('<?php skinUrl('img/','.jpg'); ?>');">
<?php if (initialPlusWeatherEnabled()): ?>
<div id="weather-container" aria-hidden="true"><canvas id="weather-canvas"></canvas></div>
<?php endif; ?>
<!--[if lt IE 9]>
<div class="browsehappy">当前网页可能 <strong>不支持</strong> 您正在使用的浏览器. 为了正常的访问, 请 <a href="https://browsehappy.com/">升级您的浏览器</a>.推荐使用：QQ、360、谷歌浏览器……</div>
<![endif]-->
<header id="header">
<div class="container clearfix">
<div class="site-name">
<h1>
<a id="logo" href="<?php $this->options->siteUrl(); ?>"><?php if ($this->options->logoUrl && ($this->options->titleForm == 'logo' || $this->options->titleForm == 'all')): ?><img src="<?php $this->options->logoUrl() ?>" alt="<?php $this->options->title() ?>" title="<?php $this->options->title() ?>" /><?php endif; ($this->options->titleForm == 'logo' && $this->options->logoUrl) ? '' : ($this->options->customTitle ? $this->options->customTitle() : $this->options->title()) ?>
</a>
</h1>
</div>
<script>function Navswith(){document.getElementById("header").classList.toggle("on")}</script>
<button id="nav-swith" aria-label="打开或收起导航" onclick="Navswith()"><span></span></button>
<?php if (initialPlusWeatherEnabled()): ?>
<ul class="mobile-weather"></ul>
<?php endif; ?>
<div id="nav">
<div id="site-search">
<form id="search" method="post" action="<?php $this->options->siteUrl(); ?>">
<input type="text" id="s" name="s" class="text" placeholder="输入关键字搜索" required />
<button type="submit"></button>
</form>
</div>
<ul class="nav-menu">
<?php if (initialPlusWeatherEnabled()): ?>
<li class="nav-weather" hidden><span id="wi" aria-hidden="true"></span><span id="wt" class="nw-temp"></span><span id="wd" class="nw-desc"></span><span id="wl" class="nw-loc"></span></li>
<?php endif; ?>
<li><a class="iconfont siteUrl" href="<?php $this->options->siteUrl(); ?>">首页</a></li>
<?php if (!empty($this->options->Navset) && in_array('ShowCategory', $this->options->Navset)): if (in_array('AggCategory', $this->options->Navset)): ?>
<li class="menu-parent"><a class="iconfont Categorya" onclick="document.getElementById('Category').classList.toggle('Categoryactive');"><?php if ($this->options->CategoryText): $this->options->CategoryText(); else: ?>分类<?php endif; ?></a>
<ul id="Category">
<?php
endif;
$this->widget('Widget_Metas_Category_List')->to($categorys);
while($categorys->next()):
if ($categorys->levels == 0):
$children = $categorys->getAllChildren($categorys->mid);
if (empty($children)):
?>
<li><a href="<?php $categorys->permalink(); ?>" title="<?php $categorys->name(); ?>"><?php $categorys->name(); ?></a></li>
<?php else: ?>
<li class="menu-parent">
<a href="<?php $categorys->permalink(); ?>" title="<?php $categorys->name(); ?>"><?php $categorys->name(); ?></a>
<ul class="menu-child">
<?php foreach ($children as $mid) {
$child = $categorys->getCategory($mid); ?>
<li><a href="<?php echo $child['permalink'] ?>" title="<?php echo $child['name']; ?>"><?php echo $child['name']; ?></a></li>
<?php } ?>
</ul>
</li>
<?php
endif;
endif;
endwhile;
?>
<?php if (in_array('AggCategory', $this->options->Navset)): ?>
</ul>
</li>
<?php
endif;
endif;
if (!empty($this->options->Navset) && in_array('ShowPage', $this->options->Navset)):
if (in_array('AggPage', $this->options->Navset)):
?>
<li class="menu-parent"><a class="iconfont PageTexta" onclick="document.getElementById('PageText').classList.toggle('PageTextactive');"><?php if ($this->options->PageText): $this->options->PageText(); else: ?>其他<?php endif; ?></a>
<ul id="PageText">
<?php
endif;
$this->widget('Widget_Contents_Page_List')->to($pages);
while($pages->next()):
?>
<li><a href="<?php $pages->permalink(); ?>" title="<?php $pages->title(); ?>"><?php $pages->title(); ?></a></li>
<?php endwhile;
if (in_array('AggPage', $this->options->Navset)): ?>
</ul>
</li>
<?php endif;
endif; ?>
</ul>
</div>
</div>
</header>
<div id="body">
<div class="container clearfix">
