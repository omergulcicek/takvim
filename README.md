# Takvim

**English** | [Türkçe](./README.tr.md)

A free calendar subscription for Turkish religious days, anniversaries and football matches. No account, no ads. The site and the events are in Turkish.

**[takvim.omergulcicek.com](https://takvim.omergulcicek.com)**

[![Picking categories on the site fills a desk calendar with their stickers](./web/public/readme-video.gif)](https://takvim.omergulcicek.com)

## How it works

1. Pick the calendars you want on the site.
2. Press the Apple Calendar, Google Calendar or Outlook button.
3. New days and match scores arrive on their own.

Google Calendar has to be added from a computer, then it shows up on your phone too. To see each calendar in its own color, subscribe to them one by one.

## Calendars

| Calendar | What's in it |
| --- | --- |
| Religious days | Kandils, religious holidays and holy nights |
| National and cultural days | Official days, cultural festivals and awareness weeks |
| Historical events | Wars, conquests, sieges and remembrance days |
| Turkish literature | Anniversaries of authors and their works |
| Islamic history | Key dates and anniversaries |
| Notable figures | Birth and death anniversaries of scholars, thinkers and statesmen |
| Beşiktaş, Fenerbahçe, Galatasaray, Trabzonspor | Süper Lig and European matches |
| National teams | Türkiye, Spain, France, England, Portugal, Germany, Argentina and Brazil |
| Champions League, Premier League, La Liga, Serie A | Matches of the clubs it follows |

## Use it in your own app

Every calendar has an `.ics` address. No key or sign-up needed.

| Address | Returns |
| --- | --- |
| `/feeds/all.ics` | Every calendar |
| `/feeds/dini-gunler.ics` | One calendar |
| `/feeds/subscribe.ics?k=dini-gunler,galatasaray` | The ones you pick |
| `/feeds/galatasaray.ics?alarm=30` | A reminder 15, 30 or 60 minutes before each match |

## Feedback

Found a missing day or a mistake? [Open an issue](https://github.com/omergulcicek/takvim/issues/new) or [write to me from the site](https://takvim.omergulcicek.com/#geri-bildirim).

To run the project on your computer, see [`web/README.md`](./web/README.md).
