# Themes and accessibility

Helyos has four colour themes. The token names stay the same and only the values change, so build with tokens and never with raw hex.

| Theme | id | When it is used |
| --- | --- | --- |
| Light | `light` | The default. Everything in this system was designed here first. |
| Dark | `dark` | When the visitor's device is set to dark mode. Deep blue-black grounds (`surface` #0E1822), light text, and a lighter action blue (#5BB8EA) with dark text on it. |
| High contrast | `contrast` | When the device asks for more contrast (macOS "Increase contrast", iOS, Android). White ground, black text, darker blues and reds. Body text 7:1 or more (WCAG AAA), borders you can see. |
| High contrast dark | `contrast-dark` | Dark mode and more contrast together. Black ground, white text. |

## Switching themes

The compiled `tokens.css` declares Light on `:root` and every other theme on `[data-theme="<id>"]`. Set the attribute on `<html>`. To follow the visitor's device settings, put this in the `<head>`, before the stylesheet, so the page never flashes the wrong theme:

```html
<script>
(function () {
  var m = function (q) { return window.matchMedia && matchMedia(q).matches; };
  var saved = localStorage.getItem('helyos-theme');
  var dark = m('(prefers-color-scheme: dark)'), more = m('(prefers-contrast: more)');
  document.documentElement.dataset.theme = saved || (more ? (dark ? 'contrast-dark' : 'contrast') : (dark ? 'dark' : 'light'));
})();
</script>
```

If the site gets a theme switch, store the visitor's choice under `helyos-theme`. A theme can also be applied to one block: `<section data-theme="dark">` themes everything inside it.

Things that stay the same in every theme: the ambulance band (`ambulance-blue` behind the photo, white text) and the blue callback band (`band`, white text), because they are already strong colour blocks. The call button keeps white text on a darkened `call-orange`.

On Windows, "Contrast themes" replace site colours altogether. `bundle.css` has a `forced-colors` block that keeps button, chip and input borders visible there, and shows selected chips with the system highlight colour.

## Contrast, checked

Every text token was checked against the ground it is used on, in each theme:

- Light and Dark: all text 4.5:1 or more, input borders and error icons 3:1 or more.
- High contrast and High contrast dark: all text 7:1 or more, input borders 4.5:1 or more.
- Known exception: `text-subtle` in Light is 3.3:1. It is kept from the original site for decorative separators only, never for text people must read.

## Error states

Errors use their own red family: `error` for icons and borders, `error-text` for messages, `error-bg` and `error-border` for a form-level alert, `error-ring` for focus on an invalid field. TextField takes an `error` prop and Alert covers whole-form failures; both set the right ARIA so screen readers announce the problem. The orange emergency colours mean urgent care, never a mistake, and the two must not be mixed.

Error messages say what to do: "Введите номер телефона", "Номер неполный: нужно 10 цифр после +38". Never only "Ошибка" or "Неверный формат". A failed booking always offers the phone number as a way out.

## Motion

Press feedback (button shrink, card and chip press, sliding arrows) and the ripple's growth switch off under `prefers-reduced-motion`. Colour changes stay, so the state is still visible.
