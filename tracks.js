/**
 * Конфигурация контента новогодней страницы для Маши.
 * Когда готовы финальные MP3 / MP4:
 *   1) Положи файлы в папку site/media/
 *   2) Поменяй ready: false -> ready: true (и при желании поправь названия/подписи)
 *   3) Если видео будет только одно — поставь у второго enabled: false
 */
window.MASHA_GIFT_CONFIG = {
  tracks: [
    {
      id: "track-clean",
      title: "С Новым годом, Маша-Маша",
      subtitle: "Версия для новогоднего застолья",
      badge: "Культурная",
      cover: "assets/cover_cat.jpg",
      src: "media/masha_clean.mp3",
      downloadName: "С Новым годом, Маша-Маша (Культурная версия).mp3",
      durationHint: "2:57",
      ready: false,
      enabled: true
    },
    {
      id: "track-full",
      title: "С Новым годом, Маша-Маша",
      subtitle: "Полная версия без купюр",
      badge: "18+",
      cover: "assets/cover_tree.jpg",
      src: "media/masha_full.mp3",
      downloadName: "С Новым годом, Маша-Маша (Полная версия 18+).mp3",
      durationHint: "2:58",
      ready: false,
      enabled: true
    }
  ],

  videos: [
    {
      id: "video-main",
      title: "Новогодний клип от Деда Мороза",
      subtitle: "Включай со звуком и улыбайся!",
      badge: "Видео 1",
      poster: "assets/video_poster_1.jpg",
      src: "media/masha_video_1.mp4",
      downloadName: "С Новым годом, Маша — Клип.mp4",
      ready: false,
      enabled: true
    },
    {
      id: "video-bonus",
      title: "Бонусное новогоднее видео",
      subtitle: "Ещё один праздничный сюрприз",
      badge: "Видео 2",
      poster: "assets/video_poster_2.jpg",
      src: "media/masha_video_2.mp4",
      downloadName: "С Новым годом, Маша — Бонус.mp4",
      ready: false,
      enabled: true
    }
  ]
};
