# YBrawl Studio

**UA** · Програма для Windows, яка робить оверлеї Brawl Stars для стріму в OBS: ранг, Elo, кубки, лог матчів, серії, міні-профіль. Готові пресети, майстерня для своїх оверлеїв, українська й англійська мова, оновлення однією кнопкою.

**EN** · A Windows app that makes Brawl Stars stream overlays for OBS: rank, Elo, trophies, match log, streaks and a mini profile. Ready presets, a workshop for your own overlays, Ukrainian and English, one-button updates.

## Що нового в 1.5.0 · What's new in 1.5.0

**UA** · Вкладка «Профіль»: графік ело з межами рангів і середньою сесією, ДНК гравця з порадою, хто тебе б'є, звіт і оцінка після кожного рейтингового матчу з рангами суперників, фільтри матчів, мапи з ротації гри з твоїм результатом, календар, рекорди, ціль і темп, друзі, картка гравця (картинка) і підсумки. Новий оверлей «Звіт після матчу». Історія збирається з 1.5.0, поки програма відкрита.

**EN** · Profile tab: Elo graph with rank borders and your average session, player DNA with a tip, who beats you, a score and report after every ranked match with opponents' ranks, match filters, the game's map rotation with your results, calendar, records, goal and pace, friends, a player card (picture) and a recap. New "Match Report" overlay. History is collected from 1.5.0 on, while the app is open.

## Завантажити · Download

Остання версія · Latest version: [Releases](../../releases/latest) → `YBrawlStudio-x.y.z-win64.zip`.

1. Розпакуй архів і запусти `YBrawlStudio.exe` · Unzip and run `YBrawlStudio.exe`.
2. Встав свій ключ Brawl Stars API і тег гравця · Paste your Brawl Stars API key and player tag.
3. Скопіюй посилання оверлею в OBS як Browser Source · Copy the overlay link into OBS as a Browser Source.

Ключ зберігається лише на твоєму комп’ютері · Your key stays on your computer only.

## Збірка · Build

Go 1.24+:

```
go install github.com/tc-hib/go-winres@latest
go-winres make --in winres/winres.json --arch amd64
GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -ldflags "-H windowsgui -s -w" -o YBrawlStudio.exe .
```

## Шрифти · Fonts

SIL Open Font License 1.1 and Apache 2.0, see `web/fonts/FONT-LICENSES.txt`.

## Fan content

This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy: www.supercell.com/fan-content-policy.

YBrawl Studio is free and not for sale. Brawl Stars and its images belong to Supercell.
Rank, fame, trophy and XP pictures are taken unmodified from the official Supercell Fan Kit (fankit.supercell.com).
