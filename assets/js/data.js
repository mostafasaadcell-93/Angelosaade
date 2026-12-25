/**
 * Angelo Saade: site data. Edit this file to change projects and contact details.
 *
 * AS_CONTACT.whatsapp is EMPTY: put Angelo's number here in international format without "+" (for example 9955XXXXXXXX),
 * and add it to phones as { display, wa, tel } to show it on the Contact page. Until then the WhatsApp buttons
 * open WhatsApp with the message ready and let the visitor pick the chat.
 *
 * MEDIA: every image registered once by id. PROJECTS: figures are from his posts and from the Solana brochure.
 * plan = { price, down (percent), months } feeds the payment calculator. months can be a list ([48, 60]) to offer a choice.
 * When a project has no posted price, set price to null and give min, max and start for the slider.
 * Optional per project: brochure (PDF path), plans (unit layouts), site (floor layout), details (cards), note (fine print).
 */
window.AS_MEDIA = {
  "opus-sunset": {
    "src": "assets/media/opus-sunset.webp",
    "thumb": "assets/media/opus-sunset.webp",
    "width": 1284,
    "height": 877,
    "alt": "The two towers of Opus Signature at sunset",
    "cap": "The towers at sunset",
    "lqip": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAAAQBACdASoYABAAPu1iqU2ppaOiMAgBMB2JQBUeg+1Jl07Azxtze05b0AD3vpJggY+jLLDKt0g3c3VAxwpKzdl964wIYcIu3YzK/2Us1Bwzhrob3bjYkwQGvjcee3seItdiMIM8UxjF/YpyQUsrZl3a36W/Dy4Lul10bQMkIk1MoAl0RrAAAA=="
  },
  "opus-model": {
    "src": "assets/media/opus-model.webp",
    "thumb": "assets/media/opus-model.webp",
    "width": 1284,
    "height": 1013,
    "alt": "Opus Signature seen as a whole, with its landscaped podium",
    "cap": "The whole project",
    "lqip": "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADwBACdASoYABIAPu1qqlEppaOiqAqpMB2JYwDA3AxvNTzqaQXIBxZvhAoBTbuXJoAA/u1hgiYG1Nr5ss0VIcKDmQpVvnBB+RsFeSxMoixIaY9W2IL1KWnDzMLAKNHE39QaZXCoQTjH35bZbqqoho+nWddnNjvlkgVS75wCE5vgqp5zEUbhDMxBreM3rmnAAAA="
  },
  "opus-street": {
    "src": "assets/media/opus-street.webp",
    "thumb": "assets/media/opus-street.webp",
    "width": 1284,
    "height": 564,
    "alt": "Opus Signature from the street at dusk",
    "cap": "Street level at dusk",
    "lqip": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoYAAoAPu1iqU2ppaOiMAgBMB2JQBOmUABAnv6XD1TlGpQAAP5ATjPLhgBdZGePi9arLJS7ewJjMzpAOzXpP/PkgOHhyXyuL/0AfeAEvjd8bf9Jf5rnH3wK1nSaopBgK5cbLrXy8exHp5EEwdNYWXvEnwAAAA=="
  },
  "opus-detail": {
    "src": "assets/media/opus-detail.webp",
    "thumb": "assets/media/opus-detail.webp",
    "width": 635,
    "height": 1371,
    "alt": "Landscaped balconies on an Opus Signature tower",
    "cap": "Landscaped balconies",
    "lqip": "data:image/webp;base64,UklGRowBAABXRUJQVlA4IIABAACwCACdASoYADMAPu1srVIppaQirBVYATAdiWcA0NLxNZB0mAV6wqonIrTAlTrgKgNTZmvC7vfN4IPXtQgEJcoTp8Kb9ZoBWx8KWwZNOAAA/itEqGHbxJIl13LpS3N6afYUTb3hmdOwJwwwMyquWB3DtAh+KrSq/6yOvOVqjLk4uhgTUZtt0rZyaW4YtF/otZR9zWwRte4FvqhgAcZ1i2FgnytfupAulWTeFuzQegFWQB5O/WN9zdDB9nIjnJMTYDHlQpsR9F8HRi1i4u5jo5L+eBNzk15dJPxL9vTfrRkd5dSlhx4PuZCpb+dxM896jEsrkc84LoSAz72oeita0S3DZiMxFOYNhZg8nRyIq1lHk4dwD6vXwhtFMOPYq4XMCpgjXeJk7+FMJrWK4oLrBZJyJ5OWndg5FiGj7qUD9XzwXH+4WhTvsdhke3OyLcLB06qZONg2X09PifJ8ilMLhgVigcvlKA1sR+e+NrqRl+AXzbb1qb5jIa1xWEKKgAiYAAA="
  },
  "corall-night": {
    "src": "assets/media/corall-night.webp",
    "thumb": "assets/media/corall-night.webp",
    "width": 696,
    "height": 1130,
    "alt": "The Corall towers on the water at night",
    "cap": "The towers from the sea",
    "lqip": "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAACwBQCdASoYACYAPuFipk2opiOiNVQMARAcCWUAw3A5XLAe+o4b+vSsVtl0nIi/+trNUvby4gAA/uvxmKHu+oFI2maI7zFRhKKMYo7Mo6Ay2OAfBAID/HbR71z7GYIRRgVwHzgyh1qzegnNHUZB4qxMCICBOsFvEku2mGo0oDOrewf0XDu7x72yLVpIN0kneRAdlw83wyPzz1Ol2FATFZfr2C763WRX6X4eR32sVlHHUUqsx800AAAA"
  },
  "corall-aerial": {
    "src": "assets/media/corall-aerial.webp",
    "thumb": "assets/media/corall-aerial.webp",
    "width": 845,
    "height": 633,
    "alt": "Corall Seaside Resort from above, with its beach",
    "cap": "The beach from above",
    "lqip": "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAABQBQCdASoYABEAPu1sqlEppaOiqAqpMB2JYwCdGaAED+GVzcayS7y2slOhITwuQKRQrfAAziYvupzqmh4AGqhCnIcKm/jUsJnRlr5OzQD7UBem5IDg202BbBdUW9RaUjsj2g2kdbP6vy96CNMNUTx0AVGqJxsc+ScAywkhb+MdToUsOuEiohyXhhEmRkglmEzElrW63ZDYk6E8vuhf2pRTx5XLsfs0WnafRy0oRkG+B6MVbmtMQAAA"
  },
  "solana-sea": {
    "src": "assets/media/solana-sea.webp",
    "thumb": "assets/media/solana-sea.webp",
    "width": 1280,
    "height": 720,
    "alt": "The three towers of Solana Grand Residences seen from the sea",
    "cap": "The towers from the sea",
    "lqip": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABwBACdASoYAA0APu1kqU2ppaOiMAgBMB2JagCdH8GJ/gO7JLhnYtLfov7g8ADeMj7fgyhiDmk5dOpEq2RkfYoSZ4K6gZcF/XvQJbDVLDT4JazTZllSzZtN62xdy9PSi6YygNFjWPq6CveaBNr9PqlrtuPV+kyJ4NQ+aCGB3QA4iuKydI4AAA=="
  },
  "solana-beach": {
    "src": "assets/media/solana-beach.webp",
    "thumb": "assets/media/solana-beach.webp",
    "width": 1280,
    "height": 720,
    "alt": "The towers of Solana Grand Residences behind the beach",
    "cap": "The beach",
    "lqip": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADQAwCdASoYAA0APu1iqk2ppaQiMAgBMB2JQBOkERhMLwddtxg37GgA/pFyVf3NeWEUf+t92MzSmBoGHvQHGaBLeFdvJxc0QDgKCL42pGUFMwojEsotNXcYeC1lEMg+iFK62ByVcCRNnseHYJLuP82TOftaNKGsgPRsxcQkf4fAR4FAOoAAAA=="
  },
  "solana-terrace": {
    "src": "assets/media/solana-terrace.webp",
    "thumb": "assets/media/solana-terrace-s.webp",
    "width": 1920,
    "height": 1080,
    "alt": "The pool terrace at Solana Grand Residences at dusk",
    "cap": "The pool terrace at dusk",
    "lqip": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAABQBACdASoYAA0APu1iqU2ppaOiMAgBMB2JaACdMoMljEl4SyJc1ZA/Th8AAP7nh/63M2fP4B7Kn/kdZmQoShKR4um2+ERrwKLglwyPrFiU3/F4bPWMKQeo3kZKdLmOlbGV1guaxDFeCIG1dtunjN8Vf/Rl6N9laPVMdxQxMbe5c9YKV/wMWMG/Wu8IeIAA"
  },
  "solana-hill": {
    "src": "assets/media/solana-hill.webp",
    "thumb": "assets/media/solana-hill-s.webp",
    "width": 1920,
    "height": 1920,
    "alt": "The three towers with the mountains of Adjara behind",
    "cap": "The three towers",
    "lqip": "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAABQBQCdASoYABgAPu1qrFEppaQiqAqpMB2JZACxDExAuuFPSjt5Uth7pFQSYH2yYM4N8uAA/rGE8ghhW/CyGZaiDNLDyZg33Z40sFOCLXb4d+sWujSYXdKdJlzDHrgQEqRKltX83av8taqsdMye3yBwBOu4UrjlB+o6LjkCVtKP2d5MiTTaJGYqCtjroKHuMnL+raLm0ZJjMSTffgmNiS9EAPoCgmuNfzZEcufESC8XbTvnurCw7oAA"
  },
  "solana-roofs": {
    "src": "assets/media/solana-roofs.webp",
    "thumb": "assets/media/solana-roofs.webp",
    "width": 1280,
    "height": 720,
    "alt": "Rooftop pools and terraces above the sea",
    "cap": "Rooftop pools",
    "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwBACdASoYAA0APu1iqU2ppaOiMAgBMB2JZACdMoR4GCfr8ujh7ztgXlgiAAD+WzItbQQnlGGMYQ8ZAJkdcROWnWC6iGh5xpjkg31sDJEdWKwNf09o0dQkHI1msUiXkQoYTH7HphOMaWvLUhDmwawXsU86W/b/i13JdNOcKwT1srzEiyXOwEXAAAA="
  },
  "solana-park": {
    "src": "assets/media/solana-park.webp",
    "thumb": "assets/media/solana-park.webp",
    "width": 1280,
    "height": 1280,
    "alt": "Rooftop gardens, the park and the beach from above",
    "cap": "Park and beach from above",
    "lqip": "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAACQBACdASoYABgAPu1ur1KppiQiqAgBMB2JQBadANaNjSeSvdeUIo++n9pVlBgA/pTY/TeBwU4ATiYvChsgBE4fumywuJZSMoU+shWHyyvFH2Q6BN1tTk1FhErPEZz0wYhnwZhaSWGMYXvW0QShYLFGe0vu6phBbbtXo/E7CZH46v504hZyz7PPeEz4wDhPXpqOd8dSkDVFXv5caYy18uWQYIyx+IagIRxOkT36UbfN3PH2aWfeYZr+xb7bJ4vRMbnvnB8AAAA="
  },
  "solana-aerial": {
    "src": "assets/media/solana-aerial.webp",
    "thumb": "assets/media/solana-aerial-s.webp",
    "width": 1536,
    "height": 1920,
    "alt": "A rooftop pool and the coastline from above",
    "cap": "Above the coast",
    "lqip": "data:image/webp;base64,UklGRgABAABXRUJQVlA4IPQAAADwBQCdASoYAB4APu1kqE2ppaOiMAgBMB2JQBidP1RbT7gceQelcUU2j2sSwWGeICqU1RQ4U1hVwAD+xcwjMc5iDA5gwAVoDDIFMiAtSinhQjOvfOvpd9QafyDp6pTVWuIS+PSBwBcutjaY+wVYXwkNC/WI/htGKASuWcK6mGnKvvvFdjSF4DJOeWOnSIogCqwF9yUbKbxqtZXRhAdTVQDJ/eUkqXBwEu2UExsX1pTWN9VZiVVHtiMu+iVVSZGZOpgh1LJgWqqu3RaXvXGjIR3ivg3Xu0qKLjZS2e+sUQ3Ci1PiU9WEIz3tHLw5X4bv7YxkeAAA"
  },
  "solana-street": {
    "src": "assets/media/solana-street.webp",
    "thumb": "assets/media/solana-street-s.webp",
    "width": 1920,
    "height": 960,
    "alt": "Street level at Solana Grand Residences, with shops and palms",
    "cap": "Street level",
    "lqip": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAADQAwCdASoYAAwAPu1iqU2ppaOiMAgBMB2JQBOkBsgtriUP5sCnIwAA/s3YX+FZmKtAKDyc6YkiIDVRvZ0/2i99UO6LthAlk80lRmHmdj1l42ldURBMSihYFTyJK1/5T38gRU+Ig30JE3TO//PDl3T+rzPXiHwzeRcN2zDy+6qs9v8NJjt31mPkD0HGgAAA"
  },
  "solana-entrance": {
    "src": "assets/media/solana-entrance.webp",
    "thumb": "assets/media/solana-entrance.webp",
    "width": 1280,
    "height": 720,
    "alt": "The entrance of Solana Grand Residences at night",
    "cap": "The entrance at night",
    "lqip": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACQAwCdASoYAA0APu1iqU2ppaOiMAgBMB2JYwC7ABDwLYQXM6oQAP6p8PUnnIlmV8x/ugAYNU5z1WMZb/2qqZCkPdjujfhwAEbZKkJrxc68Ph5IKsDTalqB8KiVlW7/tTvzAeofqyIGnSy53uz4jQFtcmdV11vNizQZBKpWbXjYwAAA"
  },
  "solana-coast": {
    "src": "assets/media/solana-coast.webp",
    "thumb": "assets/media/solana-coast-s.webp",
    "width": 1920,
    "height": 1920,
    "alt": "Solana Grand Residences and the Black Sea coast",
    "cap": "On the Black Sea coast",
    "lqip": "data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAABQBQCdASoYABgAPu1oqk+ppiOiKA1RMB2JYgAu/8A9WEq36ZzeYWtpt8z9oq8bDrbYygAA/nkk2aLMmJbcSSkq77TXIzNUaa2B+VCfhMJZnr3QxNhCswf6/4cCRDL/EKk90sgfqkfM+TBtHgmS+n1cwDRIi50wdeiEp6QVYhNHDvCOg3FhktEbzBUZzQezmlKzzR2hzFKzec1CXrc9aC4kG8v2AkTt3bSsQ2q1a0c4WK8pPxtZ5M+sJ7CzT6TpYd69rIOYt0ewsiKphXyAAA=="
  },
  "solana-spa": {
    "src": "assets/media/solana-spa.webp",
    "thumb": "assets/media/solana-spa.webp",
    "width": 1280,
    "height": 720,
    "alt": "The spa and wellness center",
    "cap": "Spa and wellness center",
    "lqip": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAABwBACdASoYAA0APu1iqk2ppaQiMAgBMB2JZgCdMoKNmPoAaiKTeEKE9BgmAAD+wWqVuCJqDJcz6B5OvazvYtLoRKfHooHLb1rq6QpDP17h4CnGBHfsusDAUoQSOROwIQw90QY/wABEDpnIsErdqLXqLVNxBShpN0DsMDjyFRNQxbHHMvBj90pZmHRaXzYY9Zl9QLuonSA1k6VEPKzJ75DhTDgAAA=="
  },
  "solana-pool": {
    "src": "assets/media/solana-pool.webp",
    "thumb": "assets/media/solana-pool.webp",
    "width": 1280,
    "height": 720,
    "alt": "The indoor pool, facing the sea",
    "cap": "Indoor pool",
    "lqip": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAABQBACdASoYAA0APu1iqU2ppaQiMAgBMB2JZACdMoQMCkXhDR7/mTLxhI7uAP4Ul0r/fxbbJYISclMtksEjvrBn76EUQlA8ZAT6Jkbq3iAD1FeZPzliLGVQo4ic+SLhwx0I1TlzF249GnucEj3Hq2rwSIPj5pW84Qhq6Bbk9IgIReAA"
  },
  "solana-gym": {
    "src": "assets/media/solana-gym.webp",
    "thumb": "assets/media/solana-gym.webp",
    "width": 1280,
    "height": 720,
    "alt": "The fitness center, facing the sea",
    "cap": "Fitness center",
    "lqip": "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADwAwCdASoYAA0APu1kqk4ppaQiMAgBMB2JQBUehCdGlL7GzvOuT8QoAP7ssGEmCBbgBDvhXfT/HKecxRsBAPqUFl5LbBLfLVO0vz47+Ubxk/wQbtDT41Jg0BotuucIUI5o+MVHJsoeNI+fEhW/jGbGvA5cRibQY0Fb1tQV63eIIGzTstXLYBH2CKwy+uOAAAA="
  },
  "solana-cowork": {
    "src": "assets/media/solana-cowork.webp",
    "thumb": "assets/media/solana-cowork.webp",
    "width": 1280,
    "height": 720,
    "alt": "A meeting room with a sea view",
    "cap": "Coworking space",
    "lqip": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAADQAwCdASoYAA0APu1kqk4ppaQiMAgBMB2JbACdABUNfZHMvzDL8VAA/dU8fOfM632SeoZmAJNioRADmPQNJLf5jXGj1LdkA3xWhzMuTmqTkREAn9a8v8qh8NFgNwDFC23dC2NB/iipOJX/sjnyAxK1jlztmfrksxt0EbKMfnHbtW+149QCUzVEFluh6n7RNPurIAAA"
  },
  "solana-play": {
    "src": "assets/media/solana-play.webp",
    "thumb": "assets/media/solana-play.webp",
    "width": 1280,
    "height": 720,
    "alt": "The children's playground",
    "cap": "Children's playground",
    "lqip": "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAACwAwCdASoYAA0APu1kqU2ppaQiMAgBMB2JQBOgA790+WFMxveEAAD+40tlVyq5UjwmdlTYbMoaqurdNEM+T0BmviUI+HRuHB0sRu66i3dzYlCeYRYBgbPkAfA41xjk3XhPx7h8cixNIFJBjpU70onPSGYZWdCVPZQ1jDd/WUG6n7+U2YqaPt/iwPYwRc9moP0FnZLRbgAAAA=="
  },
  "solana-court": {
    "src": "assets/media/solana-court.webp",
    "thumb": "assets/media/solana-court.webp",
    "width": 1280,
    "height": 720,
    "alt": "The sports court and playground from above",
    "cap": "Sports court",
    "lqip": "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAAAwBACdASoYAA0APu1iqU2ppaQiMAgBMB2JZgCdAywTlgvOeiVn+vNACdgA/qeVKadgnPFe+Aed+2sR3d/ssz9iExZzjcXwZ8v4TX3PyIWBdgI919aQD/jp6gY7usMUwD4kDbrTyd7w6X7CXy/75eZBQfIUyzo+JZPq/XJlBNI7eHaQEm90lWfuwwQ+1JNUJU/4K2cxkdexSb4P38I3mUAA"
  },
  "solana-yacht": {
    "src": "assets/media/solana-yacht.webp",
    "thumb": "assets/media/solana-yacht-s.webp",
    "width": 1920,
    "height": 1080,
    "alt": "A yacht on the Black Sea",
    "cap": "Yacht transfer to Batumi",
    "lqip": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADQAwCdASoYAA0APu1iqk2ppaQiMAgBMB2JbACdL1yAtqYpEsKpPAAA/nDddcXt5j7n+I+3LhVxMZlssEglTPMEza7DICf/SbJ9oEPn9zcDHcw1KHZyPnBBZ4Iwj+qSxYAqPr/EFLZXh4gA"
  },
  "solana-int-bedroom": {
    "src": "assets/media/solana-int-bedroom.webp",
    "thumb": "assets/media/solana-int-bedroom-s.webp",
    "width": 1600,
    "height": 1600,
    "alt": "A bedroom in neutral tones",
    "cap": "Bedroom",
    "lqip": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAAAwBQCdASoYABgAPu1qrlCppaQiqAqpMB2JZQCxH3JvQCK8fkNdYfWl+NW7PPl+UMUx4AD+N+fnmUvPaQcB4qybNEcaZxYX/57AnpJd0mmza6eyqtxNLnWWmY1Ot/uObmMdkQ2QECEdyyrvqS0Gy/uQ5D7UKLeaHCd1Ghrlp9Se9gbCTtgspXoB07O1FIGVzhGiT3gEtxUSPZ/MZoZBNTT4phQAAA=="
  },
  "solana-int-lounge": {
    "src": "assets/media/solana-int-lounge.webp",
    "thumb": "assets/media/solana-int-lounge-s.webp",
    "width": 1280,
    "height": 1920,
    "alt": "A lounge chair in a quiet corner",
    "cap": "Lounge",
    "lqip": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAADQBQCdASoYACQAPu1ssVEppaSipWsxMB2JYwC3uC5ug80tmb481+1K6uF6ONxJefD79KtVpuIAAP72jJMqbG7SDWJ4mmEOpFIl4VFmjH4nyW7havFJE+fIlQOZAHLQCkxH7WwJ62YIHrlTs7VeRDVSf/qDtLqte7edjyrU9Yo2bbHZ0k6szeByxTyY8KDdxgILfpHOVuI1R6YWX8uwd0P0xcBYBZI4B0F0AAAA"
  },
  "solana-int-table": {
    "src": "assets/media/solana-int-table.webp",
    "thumb": "assets/media/solana-int-table-s.webp",
    "width": 1440,
    "height": 1920,
    "alt": "Chairs and a wooden table in afternoon light",
    "cap": "Natural materials",
    "lqip": "data:image/webp;base64,UklGRvYAAABXRUJQVlA4IOoAAAAQBgCdASoYACAAPu1kqE2ppaOiMAgBMB2JQBOmUFHMtv860Nq8NaZqT5+DLGFVOIhp1Xyyp3DjFgAA/uSV01nryMlHnYKFVeQDnRSYHS2EtGxRNBeEokZyJC7/8k7yv6es1g+QgDhixxR+65PM4Pa9L0IlbBnt5iywWQW8qlDaxs13G90Toy8rJPjbgdRtvvMivZBWb/Q5WcMOIqk8NAfKwJf1CPU8cZY5kNvtuhx56d55oq4xnQnMWwyn7VUmEovXg0StlcZIR7COoRpZEuPcW9NcXapMXvJuckrGBUfHYUl9w5wLFYUAAAA="
  },
  "solana-int-detail": {
    "src": "assets/media/solana-int-detail.webp",
    "thumb": "assets/media/solana-int-detail-s.webp",
    "width": 1280,
    "height": 1920,
    "alt": "A table lamp by the window",
    "cap": "Details",
    "lqip": "data:image/webp;base64,UklGRtwAAABXRUJQVlA4INAAAADwBQCdASoYACQAPt1cok2opSMiNUgBEBuJYwC7IXKD73u+mCKbx3d+X9ugh4O1ShPI8OZp2RvKAAD+8qQc2yhxo1j8oafj6XpONi00ymoHTj3VwD6GDygxOjhWRUQHua4MIUT+4Nuj5E59xvLyjgWiM0ElD39EpwyVveGJX78b5wxDVct4XE+xzR1NXfA8KWvY85OUwyQAGyCYpiBUIRYQpfCIOQ17DWSh6H9R9Khk9VxVrDqN3W4RRzFRIUd6XEeRdfTrtCvsMKYc8+cmgAAA"
  },
  "solana-plan-studio": {
    "src": "assets/media/solana-plan-studio.webp",
    "thumb": "assets/media/solana-plan-studio.webp",
    "width": 611,
    "height": 1500,
    "alt": "Furnished floor plan",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRmABAABXRUJQVlA4IFQBAADwBwCdASoYADoAPu1mqVGppSOirBVbMTAdiUAVJPo46wSsmgrFnc0a/bncAtxNXORfNB+T+8PjDT5vJOfUsvkXHxvHiNJVzAAA/vCmnEJC8gI2KVshZ+mEPTHij1ZxkMy4eeif1pjDeIocX/lZGkeBnEWYhdQ3Hmu4hjDO0d6vagidEmnE04xMctxzYkwRyhHgJigoRfAPnLYo5Dr53lgFN4YeWJK4ieefl3xWDd90CNylG3WqLQG3LT9c2NvQ62tNpFT5LrMYm/hTw5nMT92MadhFyQuPGMdBro/YHKuQTiqeh64sZC+gYAkfBj2rXHsW1masI3Z71ganbIi/RVciArTaNS12s7SnremhOsR+Q7OlmKfhwCdO9wmR8U3U1IB98qjh06WtLUd54BwAIm10fSyPF4P4c9qBeaJPVoB25M+33tbbfO1uSabOIk/0G0RwIYAA"
  },
  "solana-plan-studio-tech": {
    "src": "assets/media/solana-plan-studio-tech.webp",
    "thumb": "assets/media/solana-plan-studio-tech.webp",
    "width": 649,
    "height": 1400,
    "alt": "Floor plan with dimensions",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRv4AAABXRUJQVlA4IPIAAABQBQCdASoYADMAPu1wq1EppqOiqBgMATAdiWkABRACJVSJHtoyEwRIcpZOBv0NSX5LmeAA/vCmr3T8fkf/WPt4wkxVqsGH/JgP1Mc/bWhkW2ZKO8jaQaXAIFoKwEEGZcpCsUHr6WQO0/hXP8riUt38FXLQKT78OyCVuBlbJU/yUIjqnxSifVRcD8/FkE8U12lxTmaT8qpCuIXsx+91gqtqLNgxRLxFMyipXafQiNZXzzIut7rKp11XyFdFCT6za8mlF+EFNXwp/YldDjbPwyIdr8zpCcPvGtcHH9i0HNh9mqXUO/8r3+VX9/vxp8f6eQAAAA=="
  },
  "solana-plan-1a": {
    "src": "assets/media/solana-plan-1a.webp",
    "thumb": "assets/media/solana-plan-1a.webp",
    "width": 1215,
    "height": 1500,
    "alt": "Furnished floor plan",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAAAwBQCdASoYAB0APuFep02opSOiMAwBEBwJQBbdJ3BgaSdfaigArWpzX/9LEg/cgf00AAD+4lK5nFI7yygrLmvtPjnubEFmLhpnb0XxFHoYN+gmBqOhfwT1zoKN/X8huOiJ1zVJhYSAis8nm/Tmuq0/x+ckFaj75JJU6D0dDmgJzrpioB6wHvaYvDGV3/vxOIMwYq+l29uZkSznrj9Z65SOr0XQawcCUaekS4gA6OwAAA=="
  },
  "solana-plan-1a-tech": {
    "src": "assets/media/solana-plan-1a-tech.webp",
    "thumb": "assets/media/solana-plan-1a-tech.webp",
    "width": 1051,
    "height": 1400,
    "alt": "Floor plan with dimensions",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRsIAAABXRUJQVlA4ILYAAACwBACdASoYAB8APu1arE2ppKSiMBgMATAdiWkAA+VA7QDoZpja2N/4MOOZafAAAP7zgrJKVkotOxch1c9+3LAwviJctcSn6K+EoWb7cdKoF9ADFBeKh5GYBTAt1hOPkbKLgBXHGV5LioatgbqUTyPgrCY3C1ARi9KiFsaJgplunYnad/o78TcXZgZEH6Kw2nrYobNfLlN15N2YFQnbkn207lBr3sQm2Hk7d/AutjYM8lcPgAAAAA=="
  },
  "solana-plan-1b": {
    "src": "assets/media/solana-plan-1b.webp",
    "thumb": "assets/media/solana-plan-1b.webp",
    "width": 1288,
    "height": 1500,
    "alt": "Furnished floor plan",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRuAAAABXRUJQVlA4INQAAAAQBQCdASoYABsAPu1srFEppaQiqAqpMB2JQBOgAif1w9y8IgMJGwH0B6Jbb2+iCdLAAP7oZn/mXFy60K1+2MIrHiCqa/0yb50lNOx6GJ3FCR+SQRwnCA51IKkksYzMU2PGslCVM0sRqwi0crCYmKcTLawhD8hJShRLc59+PV5+54Xb77fvAnV+mP3YvY9K1SL35GcDXt9u5xtCVGjzdtZ7Oneaunm5z2FcczAAVugzlSxtKCDfUQ3JwvnoZbbG5aXsuHm6gFYONxbpyhU+djIv/3+AAA=="
  },
  "solana-plan-1b-tech": {
    "src": "assets/media/solana-plan-1b-tech.webp",
    "thumb": "assets/media/solana-plan-1b-tech.webp",
    "width": 1290,
    "height": 1400,
    "alt": "Floor plan with dimensions",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAADwBACdASoYABoAPu1urlKppiQiqAgBMB2JaQAD42EK+ymSo+XMJdthgUDPQhg7aIAA/vN+YU99AxO6Kp+UFjlZdKeDgcc5Ek3vWLwPpQEfvhM6K51zMQ9Va3X/tF4wBb9kzT3fRF936gwmwWiGYPZHkSKCau1tRF2ikgg5cRtmL4Xv51HDd/3at5veFr1J40g0Qm2+GO7C+SwxYkygugdmAAA="
  },
  "solana-plan-2a": {
    "src": "assets/media/solana-plan-2a.webp",
    "thumb": "assets/media/solana-plan-2a.webp",
    "width": 1372,
    "height": 1500,
    "alt": "Furnished floor plan",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRvAAAABXRUJQVlA4IOQAAACwBQCdASoYABoAPu1mq06ppaOiKA1RMB2JYwCw8rQ3ASw8L+Ix59Fo2+mrthzxK22rn6CxWAAA/u/5FH6xf1qdv76/7GIEVhGi41cIdVTaozDztTaDj1Qhc/TzBTtQmFt955xAhXjdomml+rec6qGNFU/vrsBonasP9lmn7xs2/EJ0UDaBAFJLczr+Z10wthMz/CRTzSt8NMNcwPER+ViM+MnJ1nwsCQHeu/LWTB/vYWHocCN+DJlJ1HlfIk9sKBIZGfd3LpcbN9hzqoBz293i96g1aj+tOre2XFCfsAnWBb1DQAA="
  },
  "solana-plan-2a-tech": {
    "src": "assets/media/solana-plan-2a-tech.webp",
    "thumb": "assets/media/solana-plan-2a-tech.webp",
    "width": 1236,
    "height": 1400,
    "alt": "Floor plan with dimensions",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAACwBACdASoYABsAPu1krE6ppaQiKA1RMB2JaQAFEqlue3wJGR/ZoAu7cMEiE1AAAP7zck2PYcTkDxsqwPJYpkcoHceA+PE+E3VtjtHA8WlyOM/FU+JeZ1cx30/ZCOowUVGScqm/ebZtsyHi5OOLNH3QWL0q0v3lmLxbPQgMKDWue11/JgNbB9BvpeQGVr9tUemb48I5vkCLiT7DCDJWJKfn3ph+2iwME6aqAAAA"
  },
  "solana-plan-2b": {
    "src": "assets/media/solana-plan-2b.webp",
    "thumb": "assets/media/solana-plan-2b.webp",
    "width": 1500,
    "height": 1371,
    "alt": "Furnished floor plan",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAACwBQCdASoYABUAPu1ipk4ppaMiMBgMATAdiWMAwcwQ8AZHGdMPdndQxp9n4bpIXBrDhwx9awYA/vNyYXq1cxVj+bLSMpnAS5FwqAJPeztm9g8KifqHCgWRUJ1U9nmLC99PAsYxNZRR01yMBt8S4pKezo8gXhQSM5EjoVgsqBQCAvane6TORxWx3cZkcTwaeBWLqNMQvKOU7NAGuJ8CQGMgHM12UQGhi/apR6QdprzEpyAA"
  },
  "solana-plan-2b-tech": {
    "src": "assets/media/solana-plan-2b-tech.webp",
    "thumb": "assets/media/solana-plan-2b-tech.webp",
    "width": 1400,
    "height": 1261,
    "alt": "Floor plan with dimensions",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQBACdASoYABUAPuFUpU2opCOiN/qoARAcCWkAAFu1EWVp7lqF32SJuKMAAP700VNKPNqPgf28miUCtXFR9O1FfWMwviiA5XCFE5/hHaoSsV4PxXXrwKLnNn+A8l7AGZsAzjX/a7COUd3U+mtMB+AfyfwvywrvCzeImAAA"
  },
  "solana-layout": {
    "src": "assets/media/solana-layout.webp",
    "thumb": "assets/media/solana-layout.webp",
    "width": 2200,
    "height": 907,
    "alt": "A typical floor of Solana Grand Residences, furnished",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADQAwCdASoYAAkAPu1kqk4ppaQiMAgBMB2JYwCdAB6Bggn0ChIieYAA/vI0W7ahqHhSUHjMmJK/ZxyMyY4zEU1wQUS9JMfWgUWgJuRiHguJyzGNhy1wUkrX5qH3Wsk7Tj5A8AAA"
  }
};

window.AS_PROJECTS = [
  {
    "slug": "solana-grand-residences",
    "pin": [
      41.764,
      41.757
    ],
    "region": "Tsikhisdziri",
    "map": "https://www.google.com/maps/search/?api=1&query=Tsikhisdziri+Georgia",
    "title": "Solana Grand Residences",
    "mapLabel": "Solana",
    "location": "Tsikhisdziri, Adjara, Georgia",
    "type": "Premium multifunctional complex",
    "tagline": "At the foot of Petra Fortress, a few steps from the Black Sea.",
    "summary": "Studios, 1+1 and 2+1 apartments by the sea in Tsikhisdziri, from 10% down with interest-free instalments over 48 to 60 months.",
    "description": [
      "Solana Grand Residences is a premium multifunctional complex at the foot of the ancient Petra Fortress, a few steps from the Black Sea coast and the banana grove of Tsikhisdziri.",
      "Residents get a private beach, indoor and outdoor pools, a spa and wellness center, and services such as concierge, cleaning and a yacht transfer to Batumi.",
      "It is built by Solana Development, which has been creating premium residential complexes in Georgia for over 11 years."
    ],
    "stats": [
      [
        "10%",
        "down payment, from"
      ],
      [
        "60 months",
        "interest-free plan, up to"
      ],
      [
        "35.2 m²",
        "studios start from"
      ],
      [
        "6,000 m²",
        "landscaped courtyard"
      ]
    ],
    "facts": [
      [
        "Developer",
        "Solana Development"
      ],
      [
        "Apartments",
        "Studios, 1+1 and 2+1"
      ],
      [
        "Sizes",
        "35.2 to 127.3 m²"
      ],
      [
        "Handover",
        "White frame finish"
      ],
      [
        "Down payment",
        "From 10%"
      ],
      [
        "Instalments",
        "48 to 60 months, interest-free"
      ],
      [
        "Full payment",
        "Discount with 100% payment"
      ],
      [
        "Also accepted",
        "Payment in cryptocurrency"
      ]
    ],
    "highlights": [
      "Private beach",
      "Indoor and outdoor pools",
      "Spa and wellness center",
      "Fitness center",
      "Cafés and restaurants",
      "Tennis courts",
      "Sports court",
      "Children's playground",
      "Children's education center",
      "Coworking space",
      "Jogging and cycling paths",
      "Indoor and outdoor parking",
      "EV charging station",
      "Market and pharmacy",
      "Car rental",
      "Bicycle and scooter rental"
    ],
    "chips": [
      "From 10% down",
      "48 to 60 months"
    ],
    "plan": {
      "price": null,
      "down": 10,
      "months": [
        48,
        60
      ],
      "min": 40000,
      "max": 500000,
      "start": 100000
    },
    "brochure": "assets/docs/solana-grand-residences-brochure.pdf",
    "note": "Details and images are from the Solana Development brochure. Prices and availability can change, so confirm them with Angelo before you commit.",
    "heroId": "solana-terrace",
    "coverId": "solana-sea",
    "rowId": "solana-beach",
    "gallery": [
      {
        "id": "solana-sea",
        "cat": "exteriors"
      },
      {
        "id": "solana-terrace",
        "cat": "exteriors"
      },
      {
        "id": "solana-beach",
        "cat": "exteriors"
      },
      {
        "id": "solana-hill",
        "cat": "exteriors"
      },
      {
        "id": "solana-roofs",
        "cat": "exteriors"
      },
      {
        "id": "solana-park",
        "cat": "exteriors"
      },
      {
        "id": "solana-entrance",
        "cat": "exteriors"
      },
      {
        "id": "solana-street",
        "cat": "exteriors"
      },
      {
        "id": "solana-aerial",
        "cat": "exteriors"
      },
      {
        "id": "solana-coast",
        "cat": "exteriors"
      },
      {
        "id": "solana-spa",
        "cat": "amenities"
      },
      {
        "id": "solana-pool",
        "cat": "amenities"
      },
      {
        "id": "solana-gym",
        "cat": "amenities"
      },
      {
        "id": "solana-cowork",
        "cat": "amenities"
      },
      {
        "id": "solana-play",
        "cat": "amenities"
      },
      {
        "id": "solana-court",
        "cat": "amenities"
      },
      {
        "id": "solana-yacht",
        "cat": "amenities"
      },
      {
        "id": "solana-int-bedroom",
        "cat": "interiors"
      },
      {
        "id": "solana-int-lounge",
        "cat": "interiors"
      },
      {
        "id": "solana-int-table",
        "cat": "interiors"
      },
      {
        "id": "solana-int-detail",
        "cat": "interiors"
      }
    ],
    "plansTitle": "Five layouts, from 35.2 to 127.3 m²",
    "plans": [
      {
        "name": "Studio",
        "area": "From 35.2 m²",
        "id": "solana-plan-studio",
        "techId": "solana-plan-studio-tech",
        "rooms": [
          "Open living and sleeping area",
          "Bathroom",
          "Balcony"
        ]
      },
      {
        "name": "1+1 · 51.4 m²",
        "area": "From 51.4 m²",
        "id": "solana-plan-1a",
        "techId": "solana-plan-1a-tech",
        "rooms": [
          "Living room with dining area",
          "1 bedroom",
          "Bathroom",
          "Balcony"
        ]
      },
      {
        "name": "1+1 · 67.4 m²",
        "area": "From 67.4 m²",
        "id": "solana-plan-1b",
        "techId": "solana-plan-1b-tech",
        "rooms": [
          "Living room with dining area",
          "1 bedroom",
          "Bathroom",
          "Balcony"
        ]
      },
      {
        "name": "2+1 · 82.6 m²",
        "area": "From 82.6 m²",
        "id": "solana-plan-2a",
        "techId": "solana-plan-2a-tech",
        "rooms": [
          "Living room with dining area",
          "2 bedrooms",
          "Bathroom",
          "Balcony"
        ]
      },
      {
        "name": "2+1 · 127.3 m²",
        "area": "From 127.3 m²",
        "id": "solana-plan-2b",
        "techId": "solana-plan-2b-tech",
        "rooms": [
          "Living room with dining area",
          "2 bedrooms",
          "Bathroom",
          "Rounded corner terrace",
          "Balcony"
        ]
      }
    ],
    "site": {
      "id": "solana-layout",
      "kicker": "Typical floor",
      "title": "Complex layout",
      "text": "Depending on its side of the building, an apartment looks at the sea, the mountains or the city.",
      "points": [
        "Sea view",
        "Mountain and sea view",
        "Mountain and city view",
        "Mountain, city and sea view"
      ]
    },
    "details": [
      {
        "title": "Location",
        "points": [
          "Tsikhisdziri Resort: 10 minutes",
          "Kobuleti National Park: 30 minutes",
          "Petra Fortress: 30 minutes",
          "Kintrishi National Park: 45 minutes"
        ]
      },
      {
        "title": "Yacht transfer to Batumi",
        "points": [
          "Runs several times a day",
          "An alternative to standard transport and traffic",
          "A scenic route with sea views",
          "A fast and comfortable way to travel"
        ]
      },
      {
        "title": "The complex in numbers",
        "points": [
          "10,500 m² parking area",
          "4,000 m² vehicle storage (400 slots)",
          "6,000 m² landscaped courtyard",
          "4,000 m² rooftop terraces"
        ]
      },
      {
        "title": "White frame finish",
        "points": [
          "Entrance door installed",
          "Inter-apartment partitions complete",
          "Balcony railings installed",
          "Façade glazing mounted",
          "Individual sewer and water risers connected",
          "Ventilation duct installed",
          "Electrical cable laid to the distribution panel",
          "Interior partitions in foam blocks (10 to 15 cm)",
          "Walls plastered with gypsum-based mix",
          "Cement-sand floor screed",
          "Fire safety system installed"
        ]
      },
      {
        "title": "Technical advantages",
        "points": [
          "Double-glazed façade windows with Alucobond panels",
          "Structural frame designed for the region's seismic requirements",
          "Sound insulation between apartments and on façades",
          "Moisture-resistant finishing materials"
        ]
      },
      {
        "title": "Solana Development",
        "points": [
          "Over 11 years in Georgia",
          "$60 million investment portfolio",
          "200,000 m² of completed projects",
          "3 completed projects and 2 operating hotels",
          "1,000 satisfied residents"
        ]
      }
    ]
  },
  {
    "slug": "opus-signature",
    "pin": [
      41.642,
      41.632
    ],
    "region": "Batumi",
    "map": "https://www.google.com/maps/search/?api=1&query=Opus+Signature+Batumi",
    "title": "Opus Signature",
    "location": "Batumi, Georgia",
    "type": "A city within the city",
    "tagline": "Three distinctive towers across 17,000 m².",
    "summary": "Studios, 1 and 2-bedroom apartments in Batumi, from $75,000 with 10% down and 40 months to pay.",
    "description": [
      "Opus Signature is a city within the city: three distinctive towers across 17,000 m² in Batumi, Georgia, with studios, 1 and 2-bedroom apartments.",
      "Architecture in motion: sculptural curved façades, expansive glass surfaces, landscaped balconies and flowing architectural lines.",
      "Prices and payment plans can change. Confirm the current figures with Angelo before you commit."
    ],
    "stats": [
      [
        "$75,000",
        "starting price"
      ],
      [
        "10%",
        "down payment"
      ],
      [
        "40 months",
        "payment plan"
      ],
      [
        "3 towers",
        "across 17,000 m²"
      ]
    ],
    "facts": [
      [
        "Apartments",
        "Studios, 1 and 2-bedroom"
      ],
      [
        "Starting price",
        "$75,000"
      ],
      [
        "Down payment",
        "10%"
      ],
      [
        "Payment plan",
        "40 months"
      ]
    ],
    "highlights": [
      "Indoor and outdoor swimming pools",
      "Padel courts",
      "Spa and wellness facilities",
      "Fitness, spa and Pilates",
      "Kindergarten and babysitting",
      "Coworking and conference spaces",
      "Concierge and valet services"
    ],
    "chips": [
      "From $75,000",
      "10% down",
      "40 months"
    ],
    "plan": {
      "price": 75000,
      "down": 10,
      "months": 40
    },
    "heroId": "opus-sunset",
    "coverId": "opus-sunset",
    "rowId": "opus-street",
    "gallery": [
      {
        "id": "opus-sunset",
        "cat": "exteriors"
      },
      {
        "id": "opus-model",
        "cat": "exteriors"
      },
      {
        "id": "opus-street",
        "cat": "exteriors"
      },
      {
        "id": "opus-detail",
        "cat": "exteriors"
      }
    ]
  },
  {
    "slug": "corall-seaside-resort",
    "region": "Black Sea coast",
    "title": "Corall Seaside Resort",
    "location": "Black Sea coast, Georgia",
    "type": "Your property. Your private beach. Your yacht club.",
    "tagline": "Fully furnished apartments within a luxury beachfront resort.",
    "summary": "Fully furnished apartments in a beachfront resort on the Black Sea, with $21,000 to get started and 5 years to pay.",
    "description": [
      "Corall is a luxury beachfront resort on the Black Sea with fully furnished apartments and five-star hospitality.",
      "Your property, your private beach, your yacht club: $84,000 gets you on the Black Sea, with $21,000 to get started and 5 years to complete your payments.",
      "Prices and payment plans can change. Confirm the current figures with Angelo before you commit."
    ],
    "stats": [
      [
        "$21,000",
        "to get started"
      ],
      [
        "25%",
        "down payment"
      ],
      [
        "5 years",
        "to complete your payments"
      ],
      [
        "$84,000",
        "gets you on the Black Sea"
      ]
    ],
    "facts": [
      [
        "Apartments",
        "Fully furnished"
      ],
      [
        "Price",
        "$84,000"
      ],
      [
        "Down payment",
        "25% ($21,000)"
      ],
      [
        "Payment plan",
        "5 years"
      ]
    ],
    "highlights": [
      "Private beach",
      "Yacht club",
      "Fully furnished apartments",
      "Luxury beachfront resort",
      "Five-star hospitality"
    ],
    "chips": [
      "$21,000 to start",
      "25% down",
      "5 years"
    ],
    "plan": {
      "price": 84000,
      "down": 25,
      "months": 60
    },
    "heroId": "corall-night",
    "coverId": "corall-night",
    "rowId": "corall-aerial",
    "gallery": [
      {
        "id": "corall-night",
        "cat": "exteriors"
      },
      {
        "id": "corall-aerial",
        "cat": "exteriors"
      }
    ]
  }
];

window.AS_CONTACT = {
  "whatsapp": "",
  "phones": [],
  "offices": [],
  "instagram": "angelosaade.realtor"
};
