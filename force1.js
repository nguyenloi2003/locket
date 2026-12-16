// 🛡️ MinhHiep08 Security Shield - All Rights Reserved
// Unauthorized copying or decompilation is strictly prohibited.
var ua = typeof $request !== "undefined" && $request && $request.headers ? $request.headers["User-Agent"] || $request.headers["user-agent"] || '' : '';
var obj = {};
try {
  obj = JSON.parse($response.body);
} catch (_0x36106f) {
  obj = {};
}
if (!obj || typeof obj !== "object") {
  obj = {};
}
obj.state = "UPDATE";
obj.templateVersion = String(Date.now());
obj.Attention = "Chúc mừng bạn! Vui lòng không bán hoặc chia sẻ cho người khác!";
obj.entries = obj.entries || {};
obj.entries.cache_ttl_seconds = '0';
obj.entries.client_cache_ttl_sec = '0';
var _0x1756a9 = {
  app_icon_picker: "enabled",
  camera_roll: "enabled",
  camera_roll_video: "enabled",
  camera_roll_video_30s: "enabled",
  camera_roll_video_60s: "enabled",
  camera_roll_video_upload: "enabled",
  camera_roll_video_upload_30s: "enabled",
  camera_roll_video_upload_60s: "enabled",
  camera_roll_longer_video: "enabled",
  camera_roll_longer_video_30s: "enabled",
  camera_roll_longer_video_60s: "enabled",
  camera_theme: "enabled",
  locket_views: "enabled",
  long_captions: "enabled",
  longer_video: "enabled",
  longer_video_30s: "enabled",
  longer_video_60s: "enabled",
  extended_video_30s: "enabled",
  extended_video_60s: "enabled",
  photo_library_video: "enabled",
  photo_library_video_30s: "enabled",
  photo_library_video_60s: "enabled",
  gallery_video: "enabled",
  gallery_video_30s: "enabled",
  gallery_video_60s: "enabled",
  can_upload_30s_video: "enabled",
  can_upload_60s_video: "enabled",
  can_record_30s_video: "enabled",
  can_record_60s_video: "enabled",
  allow_longer_video_upload: "enabled",
  longer_video_upload: "enabled",
  unlimited_friends: "enabled",
  priority_support: "enabled",
  profile_badge: "enabled",
  profileBadge: "enabled",
  gold_since_badge: "enabled",
  goldSinceBadge: "enabled",
  gold_badge_profile_menu: "enabled",
  remove_ads: "enabled",
  video: "enabled",
  video_15s: "enabled",
  video_30s: "enabled",
  video_40s: "enabled",
  video_60s: "enabled",
  video_upload: "enabled",
  video_upload_30s: "enabled",
  video_upload_60s: "enabled",
  custom_widget_frames: "enabled",
  streak_recovery: "enabled",
  streakRecovery: "enabled",
  streaks: "enabled",
  streak: "enabled",
  streak_visualizations: "enabled",
  streak_badge: "enabled",
  groups: "enabled",
  private_mode: "enabled",
  viewer_mode: "enabled",
  close_friends: "enabled",
  camera_filter_sheet: "enabled",
  camera_filters: "enabled",
  camera_filter: "enabled",
  filter: "enabled",
  filters: "enabled",
  photo_filters: "enabled",
  ai_filters: "enabled",
  holiday_effects: "enabled",
  holiday_filters: "enabled",
  holiday_filter: "enabled",
  ar_filters: "enabled",
  face_filters: "enabled",
  profile_cover: "enabled",
  profile_cover_photo: "enabled",
  profile_customization: "enabled"
};
var _0x11ac17 = {
  app_icon_picker: false,
  camera_roll: false,
  camera_theme: false,
  locket_views: false,
  remove_ads: false,
  custom_widget_frames: false,
  filter: false,
  filters: false,
  camera_filter: false,
  camera_filters: false,
  holiday_filter: false,
  holiday_filters: false,
  holiday_effects: false,
  ai_filter: false,
  ai_filters: false
};
var _0x4e1c63 = {
  uid: "paywall_testflight",
  onboarding: false,
  after_sent_moment: false,
  after_moment: false,
  after_capture: false,
  on_foreground: false,
  holiday_effects: false,
  camera_filters: false,
  camera_filter: false,
  filters: false,
  filter: false,
  ai_filter: false,
  ai_filters: false,
  filtered_image: false,
  filtered_images: false,
  generate_filtered_image: false,
  interval: 0x278d00,
  profile_banner: true
};
var _0x17b025 = {
  title: "Nhớ follow tiktok @ltocamz ✨",
  body: "Một follow của bạn, một niềm vui của mình 💛",
  imageURL: "https://locket-vip.mhiep20077.workers.dev/assets/gold_welcome.jpg"
};
var _0x1e1d63 = {
  tag: "LOCKET GOLD",
  tag_gradient: true,
  tag_style: "gold_gradient",
  title: "Lên LocketGold rồi đó 😎",
  feature_set: [_0x17b025],
  primary_button_title: "Xong",
  campaign: "locket_gold_welcome_v3",
  start_at: "2020-01-01T00:00:00",
  end_at: "2099-12-31T23:59:59",
  use_local_time_zone: true
};
Object.assign(obj.entries, {
  'feature_gates': JSON.stringify(_0x1756a9),
  'upsell_features': JSON.stringify(_0x11ac17),
  'paywall_presentation_config': JSON.stringify(_0x4e1c63),
  'feature_discovery_popup_config': JSON.stringify(_0x1e1d63),
  'android_subscribe_gold_button_enabled': "false",
  'profile_badge_visible': "true",
  'lunar_new_year_app_icon_enabled': "true",
  'settings_instagram_url': "https://www.instagram.com/miinhhiep/",
  'settings_tiktok_url': "https://tiktok.com/@ltocamz",
  'country_code': 'US',
  'region_code': 'US',
  'is_us_user': "true",
  'camera_filters_enabled': "true",
  'camera_filter_enabled': "true",
  'holiday_filters_enabled': "true",
  'ai_filters_enabled': "true",
  'camera_filter_gold_only': "false",
  'camera_filters_gold_only': "false",
  'holiday_filters_gold_only': "false",
  'filter_gold_only': "false",
  'filters_gold_only': "false",
  'ai_filter_gold_only': "false",
  'ai_filters_gold_only': "false",
  'filter_paywall_enabled': "false",
  'camera_filter_paywall_enabled': "false",
  'filter_upsell_enabled': "false",
  'require_gold_for_filters': "false",
  'require_gold_for_filter': "false",
  'requires_gold_for_filters': "false",
  'requires_gold_for_filter': "false",
  'requires_gold_for_camera_filters': "false",
  'camera_filter_requires_gold': "false",
  'camera_filters_require_gold': "false",
  'ai_filter_requires_gold': "false",
  'ai_filters_require_gold': "false",
  'filter_requires_gold': "false",
  'filters_require_gold': "false",
  'filtered_image_requires_gold': "false",
  'filtered_images_requires_gold': "false",
  'filtered_image_gold_only': "false",
  'filtered_images_gold_only': "false",
  'free_filters_enabled': "true",
  'filter_selection_enabled': "true",
  'camera_filter_sheet_selection_enabled': "true",
  'sheet_filters_selectable': "true",
  'dismiss_filter_sheet_on_select': "true",
  'is_gold': "true",
  'has_gold': "true",
  'is_gold_user': "true",
  'user_is_gold': "true",
  'gold_user': "true",
  'gold_active': "true",
  'all_filters_free': "true",
  'unlocked_filters': "true",
  'camera_filter_max_count': '50',
  'max_camera_filters': '50'
});
var _0x162e96 = {
  history_ads_mode: "off",
  history_ads_prefetch_count: '0',
  history_ads_prefetch_immediate: "false",
  history_ads_prefetch_reroute: "false",
  history_ads_dynamic_insertion: "false",
  history_ads_refresh_prefetch_on_foreground: "false",
  history_ads_floor_price: '0',
  history_ads_floor_price_att: '0',
  history_ad_log_displayed_on_background: "false",
  history_ads_debug_menu: "false",
  sentry_sample_rate: '0',
  sentry_network_tracing: "false",
  sentry_performance_tracking: "false",
  sentry_trace_sample_rate: '0',
  sentry_profiles_sample_rate: '0'
};
Object.assign(obj.entries, _0x162e96);
var durationStr = 60 .toString();
var _0x56ea05 = {
  gold_max_duration: 60,
  goldMaxDuration: 60,
  max_duration: 60,
  maxDuration: 60,
  ultra_wide: true,
  ultraWide: true,
  volume_button: true,
  volumeButton: true,
  flash_button: true,
  telephoto: true,
  srgb: true,
  lanczos: true,
  quality_mbps: 0.6,
  qualityMbps: 0.6
};
var _0x3ad34f = {
  gold_max_duration: 60,
  goldMaxDuration: 60,
  video_max_duration: 60,
  videoMaxDuration: 60,
  max_duration: 60,
  maxDuration: 60,
  trim_max_duration: 60,
  trimMaxDuration: 60,
  camera_roll_max_duration: 60,
  camera_roll_video_max_duration: 60,
  max_file_size: 314572800,
  max_upload_bytes: 314572800,
  max_size_bytes: 314572800,
  quality_mbps: 0.6,
  qualityMbps: 0.6,
  flash_button: true
};
obj.entries.camera = JSON.stringify(_0x56ea05);
obj.entries.camera_roll = JSON.stringify(_0x3ad34f);
var _0x54a913 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rose_flower.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rose_flower.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rose_flower.png",
  sfSymbol: "camera.macro",
  emoji: ''
};
var _0x527c04 = {
  uid: "stk_rose_flower",
  id: "stk_rose_flower",
  name: "Ngậm Hoa Hồng",
  prompt: "Show the person in the photo with the exact same pose and background, but have them with a single rose in their mouth. If no person is present in the input, do not add anything to the output.",
  productUrl: null,
  colors: ["#E11D48", "#FB7185"],
  captureButtonColors: ["#E11D48", "#FB7185"],
  icon: _0x54a913,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rose_flower.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rose_flower.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rose_flower.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rose_flower.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x1c9342 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_shrek_ogre.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_shrek_ogre.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_shrek_ogre.png",
  sfSymbol: "ear",
  emoji: ''
};
var _0x590ebc = {
  uid: "stk_shrek_ogre",
  id: "stk_shrek_ogre",
  name: "Tai Ogre Shrek",
  prompt: "Show the person in the photo with the exact same pose and background, but transform them into Shrek with rounded ears, and rustic clothing while preserving the pose. Keep their hairstyle, but make it look natural in the Shrek style.",
  productUrl: null,
  colors: ["#84CC16", "#65A30D"],
  captureButtonColors: ["#84CC16", "#65A30D"],
  icon: _0x1c9342,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_shrek_ogre.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_shrek_ogre.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_shrek_ogre.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_shrek_ogre.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x5efd97 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_superhero_cape.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_superhero_cape.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_superhero_cape.png",
  sfSymbol: "shield.fill",
  emoji: ''
};
var _0x45d7c3 = {
  uid: "stk_superhero_cape",
  id: "stk_superhero_cape",
  name: "Siêu Anh Hùng",
  prompt: "Show the person in the photo with the exact same pose and background, but suit them up like a superhero in a blue and red outfit with a flowing cape while keeping their pose and framing identical.",
  productUrl: null,
  colors: ["#DC2626", "#FBBF24"],
  captureButtonColors: ["#DC2626", "#FBBF24"],
  icon: _0x5efd97,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_superhero_cape.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_superhero_cape.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_superhero_cape.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_superhero_cape.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x498349 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_spooky_ghost.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_spooky_ghost.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_spooky_ghost.png",
  sfSymbol: "moon.stars.fill",
  emoji: ''
};
var _0x1788ae = {
  uid: "stk_spooky_ghost",
  id: "stk_spooky_ghost",
  name: "Bóng Ma Nhỏ",
  prompt: "Show the person in the photo with the exact same pose, expression, and background, but subtly insert a realistic-looking ghost somewhere in the background. If no person is present, do not add any people to the output.",
  productUrl: null,
  colors: ["#38BDF8", "#818CF8"],
  captureButtonColors: ["#38BDF8", "#818CF8"],
  icon: _0x498349,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_spooky_ghost.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_spooky_ghost.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_spooky_ghost.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_spooky_ghost.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x26f5f8 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_pirate_hat.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_pirate_hat.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_pirate_hat.png",
  sfSymbol: "flag.fill",
  emoji: ''
};
var _0xac5691 = {
  uid: "stk_pirate_hat",
  id: "stk_pirate_hat",
  name: "Mũ Cướp Biển",
  prompt: "Show the person in the photo with the exact same pose and background, but dress them like a pirate from Pirates of the Caribbean while keeping their pose and facial expression identical.",
  productUrl: null,
  colors: ["#0F172A", "#E2E8F0"],
  captureButtonColors: ["#0F172A", "#E2E8F0"],
  icon: _0x26f5f8,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_pirate_hat.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_pirate_hat.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_pirate_hat.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_pirate_hat.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x1abc60 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_volcano_lava.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_volcano_lava.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_volcano_lava.png",
  sfSymbol: "flame.fill",
  emoji: ''
};
var _0x368ba0 = {
  uid: "stk_volcano_lava",
  id: "stk_volcano_lava",
  name: "Núi Lửa Dung Nham",
  prompt: "Show the person in the photo with the exact same pose, background, and facial expression, but replace the ground with molten lava, glowing magma cracks, and volcanic sparks while keeping them rooted to the spot. If no face is present, do not show any people in the output, only ever show people who were in the original input image.",
  productUrl: null,
  colors: ["#EA580C", "#EF4444"],
  captureButtonColors: ["#EA580C", "#EF4444"],
  icon: _0x1abc60,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_volcano_lava.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_volcano_lava.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_volcano_lava.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_volcano_lava.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x68c0f7 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rain_storm.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rain_storm.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rain_storm.png",
  sfSymbol: "cloud.bolt.rain.fill",
  emoji: ''
};
var _0x36e349 = {
  uid: "stk_rain_storm",
  id: "stk_rain_storm",
  name: "Mưa Bão Sấm Sét",
  prompt: "Retain the exact pose, facial features, distance, and background from the original image. Dress the subject as a character from the Wuthering Heights movie.\n\nFor Men: Dress them in the Jacob Elordi style with matching hair and outfit.\n\nFor Women: Dress them in the Margot Robbie style: A dramatic, historical-inspired red gown with a high-gloss, lacquered red skirt that is extremely voluminous and structured, forming a full bell shape from the waist down if that part is visible in the initial image. The skirt looks stiff and reflective, almost like polished vinyl. The bodice is corset-style, fitted tightly to the torso in the same glossy red material, with thin shoulder straps, a wide scoop rounded neckline, and the dress cinching the waist and creating a structured, corset-inspired silhouette WITHOUT visible boning, lacing or busks, and featuring a sheer billowing white long puffed sleeve shirt worn underneath with a scooped neckline for the white undershirt peeking out from behind the dress.\n\nConstraints: Do not modify the person's physical features, body shape, or positioning. Keep the framing and background 100% unchanged. If no person is present, return the image unaltered. Do not include Jacob Elordi or Margot Robbie themselves in the output image.",
  productUrl: null,
  colors: ["#3B82F6", "#6366F1"],
  captureButtonColors: ["#3B82F6", "#6366F1"],
  icon: _0x68c0f7,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rain_storm.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rain_storm.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rain_storm.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_rain_storm.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x158b15 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fortnite_llama.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fortnite_llama.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fortnite_llama.png",
  sfSymbol: "gamecontroller.fill",
  emoji: ''
};
var _0x5079ae = {
  uid: "stk_fortnite_llama",
  id: "stk_fortnite_llama",
  name: "Llama Fortnite",
  prompt: "Show the person in the photo with the exact same pose, expression, and background, but make the entire scene look like it was rendered inside a video game, similar to the style of Fortnite. Show no extra overlays or text on top of the photo. If no person is present, do not add any people to the output.",
  productUrl: null,
  colors: ["#A855F7", "#EC4899"],
  captureButtonColors: ["#A855F7", "#EC4899"],
  icon: _0x158b15,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fortnite_llama.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fortnite_llama.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fortnite_llama.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fortnite_llama.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x37e035 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_watercolor_art.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_watercolor_art.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_watercolor_art.png",
  sfSymbol: "paintpalette.fill",
  emoji: ''
};
var _0x40ce10 = {
  uid: "stk_watercolor_art",
  id: "stk_watercolor_art",
  name: "Tranh Màu Nước",
  prompt: "Show the person in the photo with the exact same pose, expression, and background, but render the entire scene as a watercolor painting with flowing brush strokes. If no person is present, do not add any people to the output.",
  productUrl: null,
  colors: ["#06B6D4", "#F43F5E"],
  captureButtonColors: ["#06B6D4", "#F43F5E"],
  icon: _0x37e035,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_watercolor_art.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_watercolor_art.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_watercolor_art.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_watercolor_art.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0xffcc1b = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_golden_hour.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_golden_hour.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_golden_hour.png",
  sfSymbol: "sun.max.fill",
  emoji: ''
};
var _0x4d7f7d = {
  uid: "stk_golden_hour",
  id: "stk_golden_hour",
  name: "Nắng Hoàng Hôn",
  prompt: "Show the person in the photo with the exact same pose, expression, and background, but make the scene look like it was captured during peak golden hour with warm sunlight and long shadows. If no person is present, do not add any people to the output.",
  productUrl: null,
  colors: ["#F59E0B", "#F97316"],
  captureButtonColors: ["#F59E0B", "#F97316"],
  icon: _0xffcc1b,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_golden_hour.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_golden_hour.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_golden_hour.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_golden_hour.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x43b834 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_jungle_leaf.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_jungle_leaf.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_jungle_leaf.png",
  sfSymbol: "leaf.fill",
  emoji: ''
};
var _0x130b01 = {
  uid: "stk_jungle_leaf",
  id: "stk_jungle_leaf",
  name: "Rừng Nhiệt Đới",
  prompt: "Show the person in the photo with the exact same pose, background, and facial expression, but with their background surroundings overgrown with plants in a seamless way. The person and their background should remain in the same positions. If no face is present, do not show any people in the output, only ever show people who were in the original input image.",
  productUrl: null,
  colors: ["#16A34A", "#15803D"],
  captureButtonColors: ["#16A34A", "#15803D"],
  icon: _0x43b834,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_jungle_leaf.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_jungle_leaf.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_jungle_leaf.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_jungle_leaf.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x5027c2 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_cute_zombie.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_cute_zombie.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_cute_zombie.png",
  sfSymbol: "person.fill",
  emoji: ''
};
var _0x15a63c = {
  uid: "stk_cute_zombie",
  id: "stk_cute_zombie",
  name: "Zombie Chibi",
  prompt: "Show the person in the photo with the exact same pose and background, but turn them into a zombie while keeping their pose and expression identical.",
  productUrl: null,
  colors: ["#10B981", "#8B5CF6"],
  captureButtonColors: ["#10B981", "#8B5CF6"],
  icon: _0x5027c2,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_cute_zombie.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_cute_zombie.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_cute_zombie.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_cute_zombie.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x4b7c01 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fireworks.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fireworks.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fireworks.png",
  sfSymbol: "sparkles",
  emoji: ''
};
var _0x209d46 = {
  uid: "stk_fireworks",
  id: "stk_fireworks",
  name: "Pháo Hoa Rực Rỡ",
  prompt: "Show the person in the photo with the exact same pose and background, but fill the scene with fireworks exploding in the night sky and reflecting colorful light onto the subject. Ensure the person is in the exact same pose and positioning within the frame. If no face is present, do not show any people in the output, only ever show people who were in the original input image.",
  productUrl: null,
  colors: ["#EC4899", "#8B5CF6"],
  captureButtonColors: ["#EC4899", "#8B5CF6"],
  icon: _0x4b7c01,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fireworks.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fireworks.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fireworks.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fireworks.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x570623 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_new_year_2026.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_new_year_2026.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_new_year_2026.png",
  sfSymbol: "party.popper.fill",
  emoji: ''
};
var _0x2756dd = {
  uid: "stk_new_year_2026",
  id: "stk_new_year_2026",
  name: "Năm Mới 2026",
  prompt: "Show the person in the photo with the exact same pose and background, but have them wearing decorative glasses that say Happy New Year 2026. Ensure the person is in the exact same pose and positioning within the frame. If no face is present, do not show any people in the output, only ever show people who were in the original input image.",
  productUrl: null,
  colors: ["#F59E0B", "#EF4444"],
  captureButtonColors: ["#F59E0B", "#EF4444"],
  icon: _0x570623,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_new_year_2026.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_new_year_2026.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_new_year_2026.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_new_year_2026.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x2b28cd = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_harry_potter.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_harry_potter.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_harry_potter.png",
  sfSymbol: "wand.and.stars",
  emoji: ''
};
var _0x4c3c52 = {
  uid: "stk_harry_potter",
  id: "stk_harry_potter",
  name: "Phù Thủy Hogwarts",
  prompt: "Show the person in the photo with the exact same pose and background, but show them as a character from Harry Potter wearing a robe of one of the four houes. Keep the pose and framing identical and do not change the background.",
  productUrl: null,
  colors: ["#740001", "#D3A625"],
  captureButtonColors: ["#740001", "#D3A625"],
  icon: _0x2b28cd,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_harry_potter.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_harry_potter.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_harry_potter.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_harry_potter.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x559d94 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_minecraft.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_minecraft.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_minecraft.png",
  sfSymbol: "cube.fill",
  emoji: ''
};
var _0x40d84d = {
  uid: "stk_minecraft",
  id: "stk_minecraft",
  name: "Minecraft 3D",
  prompt: "Show the person in the photo with the exact same pose, expression, and background, but make everything in the scene look like it was created from Minecraft-style blocks and show people as Minecraft characters. If no person is present, do not add any people to the output.",
  productUrl: null,
  colors: ["#22C55E", "#0EA5E9"],
  captureButtonColors: ["#22C55E", "#0EA5E9"],
  icon: _0x559d94,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_minecraft.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_minecraft.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_minecraft.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_minecraft.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x5391b0 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fire_flame.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fire_flame.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fire_flame.png",
  sfSymbol: "flame.fill",
  emoji: ''
};
var _0x3e2467 = {
  uid: "stk_fire_flame",
  id: "stk_fire_flame",
  name: "Ngọn Lửa Rực Cháy",
  prompt: "Show the persons in the photo with the exact same pose and background, but with a dramatic theatrical flame effect appearing just in front of the subject's face, as if they are performing a fantasy fire-breathing act, captured with a modern iPhone camera look.\n\nThe flame should appear as a staged visual effect, suspended in front of the mouth area without showing fire originating from inside the body. Keep the effect believable and cinematic, with a bright yellow-white core, orange and red edges, subtle motion blur, and gentle heat distortion in the nearby air.\n\nAdd a soft warm glow on nearby facial features and clothing, consistent with the flame's position, while preserving the original lighting of the scene. Do not show burns, smoke inhalation, injury, pain, damage, or distress. Do not alter the person's face, expression, identity, or pose.\n\nKeep the background, framing, depth of field, and image quality identical to the original, with the flame effect appearing as a safe staged performance element captured in-camera. Do not change the overall compsition of the photo, do not add new people to the photo, only show each person in the photo one time.",
  productUrl: null,
  colors: ["#F97316", "#EAB308"],
  captureButtonColors: ["#F97316", "#EAB308"],
  icon: _0x5391b0,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fire_flame.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fire_flame.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fire_flame.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_fire_flame.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0xd64527 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_giant_spider.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_giant_spider.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_giant_spider.png",
  sfSymbol: "ant.fill",
  emoji: ''
};
var _0xcc3ab = {
  uid: "stk_giant_spider",
  id: "stk_giant_spider",
  name: "Nhện Khổng Lồ",
  prompt: "Show the person in the photo with the exact same pose, expression, and background, but place a realistic spider perched on them somewhere, such as their shoulder or head. If no person is present, do not add any people to the output.",
  productUrl: null,
  colors: ["#334155", "#EF4444"],
  captureButtonColors: ["#334155", "#EF4444"],
  icon: _0xd64527,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_giant_spider.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_giant_spider.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_giant_spider.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_giant_spider.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x4338ac = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ocean_underwater.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ocean_underwater.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ocean_underwater.png",
  sfSymbol: "drop.fill",
  emoji: ''
};
var _0x169f10 = {
  uid: "stk_ocean_underwater",
  id: "stk_ocean_underwater",
  name: "Thủy Cung Đại Dương",
  prompt: "Show the person in the photo with the exact same pose, background, and facial expression, but as if them and their surrounding environment was underwater. If no face is present, do not show any people in the output, only ever show people who were in the original input image.",
  productUrl: null,
  colors: ["#06B6D4", "#3B82F6"],
  captureButtonColors: ["#06B6D4", "#3B82F6"],
  icon: _0x4338ac,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ocean_underwater.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ocean_underwater.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ocean_underwater.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ocean_underwater.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var _0x568171 = {
  url: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ufo_alien.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ufo_alien.png",
  remoteImage: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ufo_alien.png",
  sfSymbol: "sparkles",
  emoji: ''
};
var _0x1b6a04 = {
  uid: "stk_ufo_alien",
  id: "stk_ufo_alien",
  name: "UFO & Alien",
  prompt: "Show the person in the photo with the exact same pose and background, but show a subtle UFO hovering in the sky or an alien somewhere hidden somewhere in the user's background. If no face is present, do not show any people in the output, only ever show people who were in the original input image.",
  productUrl: null,
  colors: ["#10B981", "#8B5CF6"],
  captureButtonColors: ["#10B981", "#8B5CF6"],
  icon: _0x568171,
  textColor: "#FFFFFF",
  style: "cutout",
  overlay: true,
  overlayImageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ufo_alien.png",
  overlayImageURL: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ufo_alien.png",
  imageUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ufo_alien.png",
  iconUrl: "https://locket-vip.mhiep20077.workers.dev/assets/stickers/stk_ufo_alien.png",
  referenceImages: [],
  requires_gold: false,
  requiresGold: false,
  is_gold: false,
  isGold: false,
  unlocked: true,
  is_unlocked: true,
  isUnlocked: true,
  free: true,
  allowsTryFilter: true,
  allows_try_filter: true,
  tryButtonEnabled: true,
  try_button_enabled: true,
  type: "normal",
  filterType: "normal"
};
var customPhotoboothFilters = [_0x527c04, _0x590ebc, _0x45d7c3, _0x1788ae, _0xac5691, _0x368ba0, _0x36e349, _0x5079ae, _0x40ce10, _0x4d7f7d, _0x130b01, _0x15a63c, _0x209d46, _0x2756dd, _0x4c3c52, _0x40d84d, _0x3e2467, _0xcc3ab, _0x169f10, _0x1b6a04];
var _0x1fbce5 = {
  showFilterButton: true,
  allowsCustomFilters: true,
  referenceImageAttachmentEnabled: true,
  sheetEnabled: true,
  openSheetImmediately: false,
  pickerFilters: customPhotoboothFilters.map(function(f) { return f.uid; }),
  picker_filters: customPhotoboothFilters.map(function(f) { return f.uid; }),
  filterGroups: [],
  filter_groups: [],
  sheetFilters: [],
  sheet_filters: [],
  remoteFilters: customPhotoboothFilters,
  remote_filters: customPhotoboothFilters,
  filters: customPhotoboothFilters,
  show_filter_button: true,
  allows_custom_filters: true,
  reference_image_attachment_enabled: true,
  sheet_enabled: true,
  open_sheet_immediately: false
};
var _0x216480 = {
  celebrityUid: "locket_admin_custom",
  cameraFilterConfig: _0x1fbce5
};
var _0x204449 = {
  capture: true,
  video: true,
  viewing: true,
  catch_up: true,
  widget_looping_mode: "never"
};
Object.assign(obj.entries, {
  'camera_filter_config': JSON.stringify(_0x1fbce5),
  'celebrity_filter_config': JSON.stringify(_0x216480),
  'live_photos': JSON.stringify(_0x204449),
  'camera_roll_preview_enabled': "true",
  'camera_roll_video_enabled': "true",
  'camera_roll_video_upload_enabled': "true",
  'internal_camera_roll_video_upload_enabled': "true",
  'longer_camera_roll_videos_enabled': "true",
  'camera_roll_video_max_duration': durationStr,
  'camera_roll_max_duration': durationStr,
  'camera_roll_duration': durationStr,
  'max_video_duration': durationStr,
  'video_max_duration': durationStr,
  'video_trim_max_duration': durationStr,
  'trim_max_duration': durationStr,
  'gold_max_duration': durationStr,
  'goldMaxDuration': durationStr,
  'max_file_size': 314572800 .toString(),
  'max_upload_bytes': 314572800 .toString(),
  'video_quality_mbps': "0.6",
  'video_sound_enabled': "true",
  'microphone_enabled': "true",
  'camera_microphone_enabled': "true",
  'audio_session_deactivation_enabled': "true",
  'zoom_enabled': "true",
  'upload_main': "false",
  'upload_main_image_quality': "1.0",
  'upload_main_image_size': "1440",
  'upload_thumbnail_image_quality': "1.0",
  'upload_thumbnail_image_size': "1020"
});
var _0x5eb024 = {
  experiments: {},
  area_code_overrides: {}
};
var _0x7079cb = { threshold: 0x0, icon_name: "heart" };
var _0x1db5ea = { threshold: 0x1, icon_name: "heart.fill" };
var _0x9fb664 = { threshold: 0xa, emoji: '🤍' };
var _0x2a07c7 = { threshold: 0x64, emoji: '💛' };
var _0x57399f = { threshold: 0x1f4, emoji: "❤️‍🔥" };
var _0x3243ef = { threshold: 0x3e8, emoji: "🌟🫶🌟" };
var _0x44501d = { threshold: 0x7d0, emoji: "✨💟✨" };
var _0x39fb71 = { threshold: 0x1388, emoji: "⚡️😵‍💫⚡" };
var _0x233128 = { threshold: 0x2710, emoji: "✨⚡️😱⚡✨" };
var _0x57a6fa = { items: [_0x7079cb, _0x1db5ea, _0x9fb664, _0x2a07c7, _0x57399f, _0x3243ef, _0x44501d, _0x39fb71, _0x233128] };
var _0xe01b9d = { threshold: 0x0, icon_name: "heart" };
var _0x149054 = { threshold: 0x1, icon_name: "heart.fill" };
var _0xabd05a = { threshold: 0xa, emoji: '🤍' };
var _0x45f48e = { threshold: 0x64, emoji: '💛' };
var _0xa444bb = { threshold: 0x1f4, emoji: "❤️‍🔥" };
var _0x354cd3 = { threshold: 0x3e8, emoji: "✨💗✨" };
var _0x496b2e = { threshold: 0x7d0, emoji: "✨️⭐️✨" };
var _0x20dfb2 = { threshold: 0x1388, emoji: "✨💎✨" };
var _0x468077 = { threshold: 0x2710, emoji: "✨🔐💛✨" };
var _0x5a09f4 = { items: [_0xe01b9d, _0x149054, _0xabd05a, _0x45f48e, _0xa444bb, _0x354cd3, _0x496b2e, _0x20dfb2, _0x468077] };
Object.assign(obj.entries, {
  'max_friends_count': "999999",
  'friend_limit_mode': "disabled",
  'soft_friend_limit_threshold_count': "999999",
  'show_friend_limit_on_cam': "false",
  'signup_max_friends_count': "999999",
  'celebrity_inbox_limit': "999999",
  'celebrity_inbox_enabled': "true",
  'celebrity_vip_qr_redemption_enabled': "true",
  'friend_limit_geo_override': JSON.stringify(_0x5eb024),
  'friends_sheet_locket_count_config': JSON.stringify(_0x57a6fa),
  'friend_locket_count_config': JSON.stringify(_0x5a09f4),
  'new_friends_monitoring_enabled': "true",
  'improved_friend_suggestions': "false",
  'show_friend_suggestions_by_default': "false",
  'emoji_friend_suggestions': "false",
  'prompt_contact_permissions_on_search': "false",
  'populate_phone_numbers_from_suggest_friends': "false",
  'hide_friends_enabled': "false",
  'hide_invite_links': "false",
  'hide_skip_contacts': "false",
  'show_all_contacts': "false",
  'show_invite_suggestions': "false",
  'show_no_friends_bottom_sheet': "false",
  'signup_allow_skip_add_friends': "true",
  'signup_custom_profile_picture': "true",
  'user_data_export_enabled': "true",
  'username_suggestions_enabled': "true"
});
try {
  var streak = JSON.parse(obj.entries.streak_config || '{}');
  streak.enabled = true;
  streak.show_streak = true;
  streak.minimum_recovery_count = 0;
  streak.minimum_display_count = 0;
  obj.entries.streak_config = JSON.stringify(streak);
} catch (_0x43688e) {}
var _0x395b0e = {
  moment_views_enabled: "true",
  moment_views_v2: "true",
  record_moment_views: "true",
  notify_moment_views: "true",
  get_moment_views_as_cloud_function: "true",
  moment_reactions_v2: "true",
  chat_reactions_enabled: "true",
  conversation_reactions: "true",
  typing_indicators_enabled: "true",
  unsend_message_enabled: "true",
  reply_prototype_enabled: "true",
  messages_integration: "true",
  conversations_enabled: "true",
  fetch_moments_in_conversation: "true",
  hide_chat_button: "false",
  groups_enabled: "true",
  group_contact_invites_enabled: "true",
  groups_onboarding_accept_invite_preview_enabled: "true",
  chat_hyperlink_enabled_mode: "always_enabled",
  conversation_drafts_enabled: "true",
  send_to_self_only_mode: "always_enabled",
  time_travel_rewind_v2_enabled: "true",
  calendar_delete_moment_enabled: "true",
  calendar_rewind_enabled: "false",
  locket_yearbook_story_sharing_encouraged: "true",
  rollcall_enabled: "true",
  rollcall_comment_actions: "true",
  rollcall_profile_button: "true",
  rollcall_prompt_export_after_share: "true",
  rollcall_confirm_skip_tagging: "false",
  rollcall_tap_to_tag_enabled: "false"
};
Object.assign(obj.entries, _0x395b0e);
var _0x2dbd15 = {
  uid: "custom_frame_event_2026",
  url: "https://i.ibb.co/7dXZMyBg/1.png",
  use_local_time_zone: true,
  placement: "below",
  start_at: "2020-01-01T00:00:00",
  end_at: "2099-12-31T23:59:59"
};
var _0x49f862 = {
  id: "royal_gold_vip",
  name: "👑 VIP Royal Gold",
  border_style: "ornate_gold",
  crown_badge: true,
  badge_text: "VIP",
  corner_radius: 0x1c,
  glow_effect: true,
  glow_color: "#FFD700",
  overlay_asset: "royal_crown_frame"
};
var _0x43f0fe = {
  id: "verified_blue_vip",
  name: "💎 Tích Xanh Verified VIP",
  border_style: "ornate_gold",
  crown_badge: true,
  badge_text: "VERIFIED",
  corner_radius: 0x1c,
  glow_effect: true,
  glow_color: "#1D9BF0",
  overlay_asset: "https://locket-vip.mhiep20077.workers.dev/assets/verified_badge.png"
};
var _0x53d06e = {
  enabled: true,
  allow_custom_frames: true,
  unlock_all_styles: true,
  default_style: "royal_gold_vip",
  styles: [_0x49f862, _0x43f0fe]
};
var _0x49af7f = {
  enabled: true,
  auto_rotate: false,
  override_default: true,
  current_season_theme: "royal_gold_vip"
};
var _0x388f63 = {
  location: true,
  music: true,
  static_content: true,
  weather: true
};
var _0x292cb4 = {
  debug_menu_enabled: false,
  focus_animation: true,
  compact_header: true,
  friends_button: true,
  reverse_scroll_direction: false,
  streak_visualization: true,
  streak_visualization_style: "gradient",
  streak_header_minimum_count: 0x0,
  streak_visualization_minimum_count: 0x1,
  overlay_indicators: _0x388f63
};
var _0x57fefe = {
  profile_enabled: true,
  scanning_enabled: true
};
Object.assign(obj.entries, {
  'widget_frame_event_max_images': '10',
  'android_widget_frame_event_enabled': "true",
  'widget_badge_enabled': "true",
  'widget_badge_v2': "true",
  'widget_stale_state_enabled': "false",
  'widget_last_sent_indicator': "false",
  'widget_sync_token_reload_mode': "clearTokenNever",
  'widget_frame_event': JSON.stringify(_0x2dbd15),
  'custom_widget_frames': "enabled",
  'custom_widget_frames_enabled': "true",
  'widget_frames_config': JSON.stringify(_0x53d06e),
  'widget_frame_styles': JSON.stringify(["royal_gold_vip", "verified_blue_vip", "gold_luxury", "classic"]),
  'seasonal_frames_config': JSON.stringify(_0x49af7f),
  'live_activity_onboarding': "true",
  'live_activity_onboarding_variant': "friending",
  'register_live_activity_push_to_start_token': "true",
  'live_activity_remove_stale_start_token': "true",
  'notification_preferences_live_activities': "true",
  'notification_preferences': "true",
  'notification_reply_body_visible': "true",
  'prompt_notification_permissions_after_friending': "true",
  'activity_bar_enabled': "true",
  'journal_activity_bar_enabled': "true",
  'journal_settings': JSON.stringify(_0x292cb4),
  'qr_code_config': JSON.stringify(_0x57fefe),
  'custom_profile_pics': "true",
  'profile_menu_v2_enabled': "true"
});
var _0x2cd1ce = {
  prompt_enabled: false,
  fetching_enabled: true
};
Object.assign(obj.entries, {
  'storage_bucket': "gs://locket-img",
  'storage_bucket_video': "gs://locket-video",
  'image_cache_max_age_sec': "157680000",
  'image_cache_max_size': "400000000",
  'history_cache_age_days': "1000",
  'user_cache_max_age_sec': "86400",
  'friends_cache_max_age_sec': "86400",
  'image_fetch_cache': "true",
  'image_cache_use_shared': "true",
  'use_doc_dir_for_image_cache': "true",
  'efficient_history_cache_invalidation': "true",
  'timestamp_based_history_fetches': "true",
  'get_latest_moment_v2': "true",
  'fetch_users_from_cloud_function': "false",
  'refresh_interval': '60',
  'firestore_refresh_v2': "true",
  'firestore_refresh_v3': "true",
  'keychain_access_retries': "true",
  'blocked_users_cached_sync_enabled': "true",
  'beta_features_enabled': "true",
  'join_testflight_enabled': "true",
  'safety_center': "true",
  'help_center': "true",
  'support_v2': "true",
  'privacy_choices_setting': "true",
  'request_att_permission': "true",
  'invite_link_preview_variant': '4',
  'share_history_config': JSON.stringify(_0x2cd1ce),
  'share_history_prompt_enabled': "false",
  'use_thumbnails_for_sharing': "true",
  'use_thumbnails_in_timeline': "true",
  'persist_onboarding_step': "true",
  'onboarding_contact_permission_step': "true"
});
function hamVaForceOverride(_0x453879) {
  if (!_0x453879 || typeof _0x453879 !== "object") {
    return;
  }
  var _0x306338 = ["max_video_duration", "video_max_duration", "camera_roll_max_duration", "camera_roll_video_max_duration", "camera_roll_duration", "video_trim_max_duration", "trim_max_duration", "gold_max_duration", "goldMaxDuration"];
  for (var _0x1a5db4 = 0; _0x1a5db4 < _0x306338.length; _0x1a5db4++) {
    _0x453879[_0x306338[_0x1a5db4]] = "60.0";
  }
  _0x453879.is_gold = "true";
  _0x453879.has_gold = "true";
  _0x453879.is_gold_user = "true";
  _0x453879.user_is_gold = "true";
  _0x453879.gold_user = "true";
  _0x453879.gold_active = "true";
  _0x453879.all_filters_free = "true";
  _0x453879.unlocked_filters = "true";
  _0x453879.free_filters_enabled = "true";
  _0x453879.filter_selection_enabled = "true";
  _0x453879.require_gold_for_filters = "false";
  _0x453879.requires_gold_for_filters = "false";
  _0x453879.camera_filter_gold_only = "false";
  _0x453879.camera_filters_gold_only = "false";
  _0x453879.filter_gold_only = "false";
  _0x453879.filters_gold_only = "false";
  _0x453879.ai_filter_gold_only = "false";
  _0x453879.ai_filters_gold_only = "false";
  _0x453879.filter_paywall_enabled = "false";
  _0x453879.camera_filter_paywall_enabled = "false";
  _0x453879.filter_upsell_enabled = "false";
  _0x453879.cache_ttl_seconds = '0';
  _0x453879.client_cache_ttl_sec = '0';
}
hamVaForceOverride(obj.entries);
$done({
  'body': JSON.stringify(obj)
});
