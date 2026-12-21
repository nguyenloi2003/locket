// 🛡️ MinhHiep08 Security Shield - All Rights Reserved
// Unauthorized copying or decompilation is strictly prohibited.

function mergeConfigEntry(rawEntry, overrides) {
  var original;
  try {
    original = JSON.parse(rawEntry || "{}");
  } catch (error) {
    return JSON.stringify(overrides);
  }

  if (!original || typeof original !== "object" || Array.isArray(original)) {
    return JSON.stringify(overrides);
  }

  return JSON.stringify({ ...original, ...overrides });
}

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
  custom_widget_frames: false
};
var _0x4e1c63 = {
  uid: "paywall_testflight",
  onboarding: false,
  after_sent_moment: false,
  after_moment: false,
  after_capture: false,
  on_foreground: false,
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
  'feature_gates': mergeConfigEntry(obj.entries.feature_gates, _0x1756a9),
  'upsell_features': mergeConfigEntry(obj.entries.upsell_features, _0x11ac17),
  'paywall_presentation_config': mergeConfigEntry(obj.entries.paywall_presentation_config, _0x4e1c63),
  'feature_discovery_popup_config': JSON.stringify(_0x1e1d63),
  'android_subscribe_gold_button_enabled': "false",
  'profile_badge_visible': "true",
  'lunar_new_year_app_icon_enabled': "true",
  'settings_instagram_url': "https://www.instagram.com/miinhhiep/",
  'settings_tiktok_url': "https://tiktok.com/@ltocamz",
  'country_code': 'US',
  'region_code': 'US',
  'is_us_user': "true",
  'is_gold': "true",
  'has_gold': "true",
  'is_gold_user': "true",
  'user_is_gold': "true",
  'gold_user': "true",
  'gold_active': "true"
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
var _0x204449 = {
  capture: true,
  video: true,
  viewing: true,
  catch_up: true,
  widget_looping_mode: "never"
};
Object.assign(obj.entries, {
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
  _0x453879.cache_ttl_seconds = '0';
  _0x453879.client_cache_ttl_sec = '0';
}
hamVaForceOverride(obj.entries);
$done({
  'body': JSON.stringify(obj)
});
