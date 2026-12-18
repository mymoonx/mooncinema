# MoonCinema 🌙

Соберите друзей в одном мире Minecraft, поставьте экран на стену и смотрите видео вместе. Ведущий управляет воспроизведением, а зрители могут предложить следующий ролик и проголосовать за него.

**[Скачать MoonCinema 6.6.9](https://github.com/mymoonx/mooncinema/releases/tag/v6.6.9)** · [Установка](#установка) · [33 скриншота](GALLERY.md)

**Minecraft Java 26.3 · Fabric Loader 0.20.1+ · Fabric API · Java 25 · Windows x64**

[![Совместный просмотр на большом экране в Minecraft](screenshots/6.6.9/thumbs/cinema.webp)](screenshots/6.6.9/cinema.png)

## Установка

| Где устанавливать | Файл | Куда положить |
| --- | --- | --- |
| На компьютере каждого участника | [MoonCinema для Fabric](https://github.com/mymoonx/mooncinema/releases/download/v6.6.9/MoonCinema-6.6.9-Fabric-26.3.jar) | `mods` |
| На выделенном сервере Fabric | [MoonCinema Rooms для Fabric](https://github.com/mymoonx/mooncinema/releases/download/v6.6.9/MoonCinema-Rooms-6.6.9-Fabric-26.3.jar) | `mods` вместе с Fabric API |
| На сервере Paper | [MoonCinema Rooms для Paper](https://github.com/mymoonx/mooncinema/releases/download/v6.6.9/MoonCinema-Rooms-6.6.9-Paper-26.3.jar) | `plugins` |

[Все три файла и инструкции в ZIP](https://github.com/mymoonx/mooncinema/releases/download/v6.6.9/MoonCinema-6.6.9.zip) · [Контрольные суммы SHA-256](https://github.com/mymoonx/mooncinema/releases/download/v6.6.9/SHA256SUMS.txt)

1. Закройте игру. Сохраните копию профиля и уберите из `mods` старый JAR MoonCinema. Оставьте настройки и кэш на месте.
2. Установите Fabric API для Minecraft 26.3 и добавьте клиентский JAR. Откройте меню клавишей **F8**. При первом запуске установите компоненты плеера. Для них потребуется около 238 МиБ и место для временных файлов.
3. **В одиночной игре и по локальной сети** достаточно клиентского мода у каждого игрока. Владелец мира открывает его для сети.
4. **На выделенном сервере** установите только один вариант Rooms под ваш сервер и перезапустите его. Плеер и меню F8 появятся у игроков с клиентским модом. Оператор может проверить настройки командой `/mooncinema settings`.

Если вы переходите с тестовой сборки 6.7.1, замените JAR вручную. Версия 6.6.9 вышла позже, хотя её номер меньше.

## Как смотреть вместе

Откройте **F8 → Сеансы**, создайте сеанс и пригласите друзей. К закрытому сеансу можно присоединиться по коду. Включите передачу видео у ведущего и следование за ведущим у зрителей. Сервер синхронизирует просмотр. Видео и звук каждый участник получает на своём компьютере.

Администратор может управлять сеансами, полотнами и доступом через **Сеансы → Управление**. На Paper по умолчанию это доступно операторам и игрокам с правом `mooncinema.admin`. Для одного общего кинозала используйте `/mooncinema mode cinema`. Игроки присоединяются добровольно.

## Что можно смотреть

- YouTube и Shorts, прямые эфиры и записи Twitch, аниме с выбором серии и озвучки.
- Локальные видео, прямые ссылки на потоки и публичные ролики VK Видео.
- Во время игры можно оставить видео в мини-плеере или на полотне в мире. В меню профиля доступны аккаунты YouTube и Twitch, в настройках — уведомления и сетевые профили.

У каждого участника должен быть доступ к источнику. На эфирах возможны задержки и буферизация. Воспроизведение отдельных клипов VK и эфиров VK Live пока проверено не полностью. Для аниме могут понадобиться Edge или Chrome. Доступность серий и качества зависит от источника.

## Совместимость с Dream Displays

MoonCinema 6.6.9 работает самостоятельно. [Dream Displays](https://github.com/arnodoelinger/dreamdisplays) можно оставить для его собственных экранов. Для совместного просмотра используйте одну версию MoonCinema у всех участников и на сервере.

Старые версии 0.6.0 используют другую систему комнат. Для старого профиля сохранены [Alpha 5.3 с Dream Displays JW.1](https://github.com/mymoonx/mooncinema/releases/tag/v0.6.0-alpha.5.3) и [Alpha 5.2](https://github.com/mymoonx/mooncinema/releases/tag/v0.6.0-alpha.5.2).

## Обратная связь

[Сообщить об ошибке](https://github.com/mymoonx/mooncinema/issues/new) · Укажите версию мода, источник, шаги воспроизведения и роль в сеансе. Перед отправкой удалите из логов пароли, токены, коды сеансов и личные ссылки.

Автор MoonCinema — **mymoon_x**. Dream Displays — отдельный проект arnodoelinger и соавторов с [лицензией LGPL-3.0](https://github.com/arnodoelinger/dreamdisplays/blob/main/LICENSE).

## Скриншоты MoonCinema 6.6.9

Нажмите на снимок, чтобы открыть его в полном размере.

### Совместный просмотр

| Сеанс у ведущего | Тот же сеанс у зрителя |
| :---: | :---: |
| [![Сеанс у ведущего](screenshots/6.6.9/thumbs/session-host.webp)](screenshots/6.6.9/session-host.png) | [![Тот же сеанс у зрителя](screenshots/6.6.9/thumbs/session-viewer.webp)](screenshots/6.6.9/session-viewer.png) |

| Синхронизация в плеере | Действия с участником |
| :---: | :---: |
| [![Синхронизация в плеере](screenshots/6.6.9/thumbs/player-members.webp)](screenshots/6.6.9/player-members.png) | [![Действия с участником](screenshots/6.6.9/thumbs/session-controls.webp)](screenshots/6.6.9/session-controls.png) |

| Активные сеансы | Права игроков |
| :---: | :---: |
| [![Активные сеансы](screenshots/6.6.9/thumbs/server-admin.webp)](screenshots/6.6.9/server-admin.png) | [![Права игроков](screenshots/6.6.9/thumbs/server-rules.webp)](screenshots/6.6.9/server-rules.png) |

### Аккаунты и общение

| Меню профиля | Подключённые аккаунты |
| :---: | :---: |
| [![Меню профиля](screenshots/6.6.9/thumbs/profile-menu.webp)](screenshots/6.6.9/profile-menu.png) | [![Подключённые аккаунты](screenshots/6.6.9/thumbs/connected-accounts.webp)](screenshots/6.6.9/connected-accounts.png) |

| Свой канал на YouTube | Канал Minecraft на Twitch |
| :---: | :---: |
| [![Свой канал на YouTube](screenshots/6.6.9/thumbs/youtube-mine.webp)](screenshots/6.6.9/youtube-mine.png) | [![Канал Minecraft на Twitch](screenshots/6.6.9/thumbs/twitch-channel.webp)](screenshots/6.6.9/twitch-channel.png) |

| Комментарии под видео | Ветка ответов и мини-плеер |
| :---: | :---: |
| [![Комментарии под видео](screenshots/6.6.9/thumbs/youtube-comments.webp)](screenshots/6.6.9/youtube-comments.png) | [![Ветка ответов и мини-плеер](screenshots/6.6.9/thumbs/youtube-replies.webp)](screenshots/6.6.9/youtube-replies.png) |

| Комментарии в Shorts | Чат Twitch в режиме кинотеатра |
| :---: | :---: |
| [![Комментарии в Shorts](screenshots/6.6.9/thumbs/shorts-comments.webp)](screenshots/6.6.9/shorts-comments.png) | [![Чат Twitch в режиме кинотеатра](screenshots/6.6.9/thumbs/twitch-chat.webp)](screenshots/6.6.9/twitch-chat.png) |

### YouTube, Shorts и Twitch

| Лента YouTube | Канал Minecraft |
| :---: | :---: |
| [![Лента YouTube](screenshots/6.6.9/thumbs/youtube.webp)](screenshots/6.6.9/youtube.png) | [![Канал Minecraft](screenshots/6.6.9/thumbs/youtube-channel.webp)](screenshots/6.6.9/youtube-channel.png) |

| Видеоплеер | Параметры видео |
| :---: | :---: |
| [![Видеоплеер](screenshots/6.6.9/thumbs/player.webp)](screenshots/6.6.9/player.png) | [![Параметры видео](screenshots/6.6.9/thumbs/player-settings.webp)](screenshots/6.6.9/player-settings.png) |

| Лента Shorts | Вертикальный плеер |
| :---: | :---: |
| [![Лента Shorts](screenshots/6.6.9/thumbs/shorts-feed.webp)](screenshots/6.6.9/shorts-feed.png) | [![Вертикальный плеер](screenshots/6.6.9/thumbs/shorts.webp)](screenshots/6.6.9/shorts.png) |

| Шахматные трансляции Twitch | Прямой эфир Twitch |
| :---: | :---: |
| [![Шахматные трансляции Twitch](screenshots/6.6.9/thumbs/twitch-chess.webp)](screenshots/6.6.9/twitch-chess.png) | [![Прямой эфир Twitch](screenshots/6.6.9/thumbs/twitch-live.webp)](screenshots/6.6.9/twitch-live.png) |

### Аниме и мини-плеер

| Каталог аниме | Страница тайтла |
| :---: | :---: |
| [![Каталог аниме](screenshots/6.6.9/thumbs/anime-catalog.webp)](screenshots/6.6.9/anime-catalog.png) | [![Страница тайтла](screenshots/6.6.9/thumbs/anime-title.webp)](screenshots/6.6.9/anime-title.png) |

| Выбор серии в плеере | Подготовка следующей серии |
| :---: | :---: |
| [![Выбор серии в плеере](screenshots/6.6.9/thumbs/anime-episodes.webp)](screenshots/6.6.9/anime-episodes.png) | [![Подготовка следующей серии](screenshots/6.6.9/thumbs/anime-queue.webp)](screenshots/6.6.9/anime-queue.png) |

| Видео поверх каталога | Аниме на большом экране |
| :---: | :---: |
| [![Видео поверх каталога](screenshots/6.6.9/thumbs/mini-player.webp)](screenshots/6.6.9/mini-player.png) | [![Аниме на большом экране](screenshots/6.6.9/thumbs/cinema-side.webp)](screenshots/6.6.9/cinema-side.png) |

### Настройки

| Настройки полотна | Оформление |
| :---: | :---: |
| [![Настройки полотна](screenshots/6.6.9/thumbs/canvas-settings.webp)](screenshots/6.6.9/canvas-settings.png) | [![Оформление](screenshots/6.6.9/thumbs/appearance.webp)](screenshots/6.6.9/appearance.png) |

| Боковая панель | Уведомления в игре и меню |
| :---: | :---: |
| [![Боковая панель](screenshots/6.6.9/thumbs/sidebar.webp)](screenshots/6.6.9/sidebar.png) | [![Уведомления в игре и меню](screenshots/6.6.9/thumbs/notifications.webp)](screenshots/6.6.9/notifications.png) |
