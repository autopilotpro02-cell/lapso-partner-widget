# Widget partenaire Lapso · Lapso partner widget

Affichez une carte « Essayer avec Lapso » dans votre site, votre application SaaS ou votre centre d'aide, et percevez **25 % du premier paiement** de chaque client apporté grâce au [programme partenaire Lapso](https://trylapso.com/editeurs.html).

- Sans dépendance, environ 3 Ko, sans cookie tiers.
- Isolé dans un Shadow DOM : il ne touche pas à vos styles.
- Thème clair ou sombre, carte complète ou bouton compact.

## Intégration

```html
<script src="https://trylapso.com/partner.js" async></script>
<lapso-partner code="votre-code"></lapso-partner>
```

Votre code partenaire se trouve dans votre espace : https://trylapso.com/connexion.html

## Options

| Attribut | Valeurs | Effet |
| --- | --- | --- |
| `code` | votre code | Attribue les inscriptions à votre compte |
| `theme` | `light`, `dark` | Fond clair ou sombre |
| `size` | `normal`, `small` | Carte complète ou bouton compact |
| `page` | `inscription.html`, `catalogue.html`, `detecteur.html`… | Page de destination |
| `title-text`, `text` | texte libre | Remplace le titre et la phrase |

Sans balise personnalisée : `<div data-lapso-partner data-code="votre-code"></div>`.

## Exemples

- [`examples/index.html`](examples/index.html) : toutes les variantes
- [`examples/react.jsx`](examples/react.jsx) : composant React
- [`examples/wordpress.php`](examples/wordpress.php) : extension WordPress avec le shortcode `[lapso code="votre-code"]`

## Suivre vos résultats

Clics, inscriptions et commissions sont visibles dans votre espace partenaire et via l'[API partenaire](https://trylapso.com/developpeurs.html#api), compatible Zapier et Make.

## Licence

MIT. Un outil open source de [Lapso](https://trylapso.com).
