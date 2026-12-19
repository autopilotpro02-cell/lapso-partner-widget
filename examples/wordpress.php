<?php
/**
 * Plugin Name: Lapso Partner
 * Description: Shortcode [lapso code="votre-code" theme="light"] pour afficher la carte partenaire Lapso.
 * Version: 0.1.0
 * License: MIT
 */
add_shortcode('lapso', function ($atts) {
  $a = shortcode_atts(['code' => '', 'theme' => 'light', 'size' => 'normal', 'page' => 'inscription.html'], $atts);
  wp_enqueue_script('lapso-partner', 'https://trylapso.com/partner.js', [], null, true);
  return sprintf('<lapso-partner code="%s" theme="%s" size="%s" page="%s"></lapso-partner>',
    esc_attr($a['code']), esc_attr($a['theme']), esc_attr($a['size']), esc_attr($a['page']));
});
