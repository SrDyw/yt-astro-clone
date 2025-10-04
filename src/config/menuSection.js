// src/config/menuConfig.js
import HomeFilled from "@/icons/HomeFilled.astro";
import YTShort from "@/icons/YTShort.astro";
import YTHistory from "@/icons/YTHistory.astro";
import YTPlaylist from "@/icons/YTPlaylist.astro";
import YTSubscription from "@/icons/YTSubscription.astro";
import YTArrowLeft from "@/icons/YTArrowRight.astro";
import YTYourVideos from "@/icons/YTYourVideos.astro";
import YTLater from "@/icons/YTLater.astro";
import YTLike from "@/icons/YTLike.astro";
import YTMusic from "@/icons/YTMusic.astro";
import YTLive from "@/icons/YTLive.astro";
import YTGaming from "@/icons/YTGaming.astro";
import YTNews from "@/icons/YTNews.astro";
import YTSports from "@/icons/YTSports.astro";
import YTLearning from "@/icons/YTLearning.astro";
import YTFashiondNBeauty from "@/icons/YTFashiondNBeauty.astro";
import YTStudio from "@/icons/YTStudio.astro";
import YTKids from "@/icons/YTKids.astro";
import YTSettings from "@/icons/YTSettings.astro";
import YTReport from "@/icons/YTReport.astro";
import YTFeedback from "@/icons/YTFeedback.astro";
import YTHelp from "@/icons/YTHelp.astro";

export const menuSections = [
  {
    items: [
      {
        title: "Home",
        href: "/hola",
        StartIcon: HomeFilled,
        iconClass: "scale-[1]",
      },
      {
        title: "Shorts",
        href: "/shorts",
        StartIcon: YTShort,
        iconClass: "scale-[1]",
      },
      {
        title: "Subscriptions",
        href: "/shorts",
        StartIcon: YTSubscription,
        iconClass: "scale-[1]",
      },
    ],
  },
  {
    items: [
      {
        title: "You",
        href: "/hola",
        EndIcon: YTArrowLeft,
        iconClass: "scale-[1]",
      },
      {
        title: "History",
        href: "/hola",
        StartIcon: YTHistory,
        iconClass: "scale-[1]",
      },
      {
        title: "Playlist",
        href: "/hola",
        StartIcon: YTPlaylist,
        iconClass: "scale-[1]",
      },
      {
        title: "Your videos",
        href: "/hola",
        StartIcon: YTYourVideos,
        iconClass: "scale-[1]",
      },
      {
        title: "Watch later",
        href: "/hola",
        StartIcon: YTLater,
        iconClass: "scale-[1]",
      },
      {
        title: "Liked videos",
        href: "/hola",
        StartIcon: YTLike,
        iconClass: "scale-[1]",
      },
    ],
  },
];

export const menuSections2 = [
  {
    items: [
      {
        title: "Explore",
      },
      {
        title: "Music",
        href: "/music",
        StartIcon: YTMusic,
      },
      {
        title: "Live",
        href: "/live",
        StartIcon: YTLive,
      },
      {
        title: "Gaming",
        href: "/music",
        StartIcon: YTGaming,
      },
      {
        title: "News",
        href: "/music",
        StartIcon: YTNews,
      },
      {
        title: "Sports",
        href: "/music",
        StartIcon: YTSports,
      },
      {
        title: "Learning",
        href: "/music",
        StartIcon: YTLearning,
      },
      {
        title: "Fashion & Beauty",
        href: "/music",
        StartIcon: YTFashiondNBeauty,
      },
    ],
  },
  {
    items: [
      {
        title: "More from YouTube"
      },
      {
        title: "Youtube Studio",
        StartIcon: YTStudio,
        href: "/"
      },
      {
        title: "YouTube Kids",
        StartIcon: YTKids,
        href: "/"
      }
    ],
  },
  {
    items: [
      {
        title: "Settings",
        StartIcon: YTSettings,
        href: "/"
      },
      {
        title: "Report history",
        StartIcon: YTReport,
        href: "/"
      },
      {
        title: "Help",
        StartIcon: YTHelp,
        href: "/"
      },
      {
        title: "Send feedback",
        StartIcon: YTFeedback,
        href: "/"
      }
    ]
  }
];
