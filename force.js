// ============================================================
// Locket Remote Config Rewrite
// Endpoint: firebaseremoteconfig.googleapis.com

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

var userAgentHeader = Object.keys($request.headers).find(function (name) {
    return name.toLowerCase() === "user-agent";
});
var ua = userAgentHeader ? $request.headers[userAgentHeader] : null;
var rewriteEnabled = typeof ua === "string" && ua.toLowerCase().includes("locket");
console.log("[locket_rc] force.js started " + JSON.stringify({
    userAgent: ua,
    rewriteEnabled: rewriteEnabled
}));
var obj = JSON.parse($response.body);
console.log("[locket_rc] response state " + JSON.stringify({
    state: obj.state == null ? null : obj.state
}));

if (rewriteEnabled) {
    // obj.Attention = "Chúc mừng bạn! Vui lòng không bán hoặc chia sẻ cho người khác!";
    obj.entries = obj.entries || {};

    // ============================================================
    // 1. CẤU HÌNH GOLD, FEATURE GATES & PAYWALL
    // ============================================================
    Object.assign(obj.entries, {
        feature_gates: mergeConfigEntry(obj.entries.feature_gates, {
            app_icon_picker: "enabled",
            camera_roll: "enabled",
            camera_roll_video: "enabled",
            camera_roll_video_upload: "enabled",
            camera_roll_longer_video: "enabled",
            longer_video_upload: "enabled",
            camera_theme: "enabled",
            locket_views: "enabled",
            long_captions: "enabled",
            longer_video: "enabled",
            unlimited_friends: "enabled",
            priority_support: "enabled",
            profile_badge: "enabled",
            remove_ads: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            streak_recovery: "enabled",
            // app_icon_picker: "enabled",
            // camera_roll: "enabled",
            // camera_roll_video: "enabled",
            // camera_roll_video_30s: "enabled",
            camera_roll_video_60s: "enabled",
            // camera_roll_video_upload: "enabled",
            // camera_roll_video_upload_30s: "enabled",
            camera_roll_video_upload_60s: "enabled",
            // camera_roll_longer_video: "enabled",
            // camera_roll_longer_video_30s: "enabled",
            camera_roll_longer_video_60s: "enabled",
            // camera_theme: "enabled",
            // locket_views: "enabled",
            // long_captions: "enabled",
            // longer_video: "enabled",
            // longer_video_30s: "enabled",
            longer_video_60s: "enabled",
            // extended_video_30s: "enabled",
            extended_video_60s: "enabled",
            photo_library_video: "enabled",
            // photo_library_video_30s: "enabled",
            photo_library_video_60s: "enabled",
            gallery_video: "enabled",
            // gallery_video_30s: "enabled",
            gallery_video_60s: "enabled",
            // can_upload_30s_video: "enabled",
            can_upload_60s_video: "enabled",
            // can_record_30s_video: "enabled",
            can_record_60s_video: "enabled",
            allow_longer_video_upload: "enabled",
            longer_video_upload: "enabled",
            // unlimited_friends: "enabled",
            // priority_support: "enabled",
            // profile_badge: "enabled",
            // profileBadge: "enabled",
            // gold_since_badge: "enabled",
            // goldSinceBadge: "enabled",
            // gold_badge_profile_menu: "enabled",
            // remove_ads: "enabled",
            // video: "enabled",
            // video_15s: "enabled",
            // video_30s: "enabled",
            // video_40s: "enabled",
            video_60s: "enabled",
            video_upload: "enabled",
            // video_upload_30s: "enabled",
            video_upload_60s: "enabled",
            // custom_widget_frames: "enabled",
            // streak_recovery: "enabled",
            // streakRecovery: "enabled",
            // streaks: "enabled",
            // streak: "enabled",
            // streak_visualizations: "enabled",
            // streak_badge: "enabled",
            // groups: "enabled",
            // private_mode: "enabled",
            // viewer_mode: "enabled",
            // close_friends: "enabled",
            // profile_cover: "enabled",
            // profile_cover_photo: "enabled",
            // profile_customization: "enabled"
        }),
        upsell_features: mergeConfigEntry(obj.entries.upsell_features, {
            app_icon_picker: true,
            camera_roll: true,
            camera_theme: true,
            locket_views: true,
            remove_ads: true,
            custom_widget_frames: true
        }),
        paywall_presentation_config: mergeConfigEntry(obj.entries.paywall_presentation_config, {
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            on_foreground: false,
            interval: 2592000,
            profile_banner: true
        }),

        android_subscribe_gold_button_enabled: "false",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true",

    });

    // ============================================================
    // 2. CHẶN QUẢNG CÁO & TẮT TRACKING (SENTRY)
    // ============================================================
    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_prefetch_reroute: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_refresh_prefetch_on_foreground: "false",
        history_ads_floor_price: "0",
        history_ads_floor_price_att: "0",
        history_ad_log_displayed_on_background: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false",
        sentry_trace_sample_rate: "0",
        sentry_profiles_sample_rate: "0"
    });

    // ============================================================
    // 3. CAMERA, VIDEO & UPLOAD QUALITY
    // ============================================================
    var cameraVideoDurationSeconds = 60.0;
    var videoDurationSeconds = 60.0;
    var videoDurationText = videoDurationSeconds.toFixed(1);
    var cameraRollMaxUploadBytes = 300 * 1024 * 1024;
    var originalCameraRollConfig = {};
    try { originalCameraRollConfig = JSON.parse(obj.entries.camera_roll || "{}"); } catch (e) { }

    Object.assign(obj.entries, {
        camera: JSON.stringify({
            gold_max_duration: cameraVideoDurationSeconds,
            goldMaxDuration: cameraVideoDurationSeconds,
            max_duration: cameraVideoDurationSeconds,
            maxDuration: cameraVideoDurationSeconds,
            ultra_wide: true,
            ultraWide: true,
            volume_button: true,
            volumeButton: true,
            flash_button: true,
            telephoto: true,
            srgb: true,
            lanczos: true,
            quality_mbps: 0.9,
            qualityMbps: 0.9
        }),
        camera_roll: JSON.stringify(Object.assign({}, originalCameraRollConfig, {
            gold_max_duration: videoDurationSeconds,
            goldMaxDuration: videoDurationSeconds,
            video_max_duration: videoDurationSeconds,
            videoMaxDuration: videoDurationSeconds,
            max_duration: videoDurationSeconds,
            maxDuration: videoDurationSeconds,
            trim_max_duration: videoDurationSeconds,
            trimMaxDuration: videoDurationSeconds,
            camera_roll_max_duration: videoDurationSeconds,
            camera_roll_video_max_duration: videoDurationSeconds,
            max_file_size: cameraRollMaxUploadBytes,
            max_upload_bytes: cameraRollMaxUploadBytes,
            max_size_bytes: cameraRollMaxUploadBytes,
            quality_mbps: 0.9,
            qualityMbps: 0.9,
            flash_button: true
        })),
        live_photos: JSON.stringify({
            capture: true,
            viewing: true,
            catch_up: true,
            widget_looping_mode: "never"
        }),
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        camera_roll_video_max_duration: videoDurationText,
        camera_roll_max_duration: videoDurationText,
        camera_roll_duration: videoDurationText,
        max_video_duration: videoDurationText,
        video_max_duration: videoDurationText,
        video_trim_max_duration: videoDurationText,
        trim_max_duration: videoDurationText,
        gold_max_duration: videoDurationText,
        goldMaxDuration: videoDurationText,
        max_file_size: String(cameraRollMaxUploadBytes),
        max_upload_bytes: String(cameraRollMaxUploadBytes),
        video_quality_mbps: "0.9",
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true",
        upload_main: "false",
        upload_main_image_quality: "1.0",
        upload_main_image_size: "1440",
        upload_thumbnail_image_quality: "1.0",
        upload_thumbnail_image_size: "1020"
    });

    // ============================================================
    // 4. BẠN BÈ, GIỚI HẠN & ĐỀ XUẤT KẾT BẠN
    // ============================================================
    Object.assign(obj.entries, {
        max_friends_count: "999999",
        friend_limit_mode: "0",
        soft_friend_limit_threshold_count: "999999",
        show_friend_limit_on_cam: "false",
        signup_max_friends_count: "999999",
        celebrity_inbox_limit: "999999",
        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
        friends_sheet_locket_count_config: JSON.stringify({
            items: [
                { threshold: 0, icon_name: "heart" },
                { threshold: 1, icon_name: "heart.fill" },
                { threshold: 10, emoji: "🤍" },
                { threshold: 100, emoji: "💛" },
                { threshold: 500, emoji: "❤️‍🔥" },
                { threshold: 1000, emoji: "🌟🫶🌟" },
                { threshold: 2000, emoji: "✨💟✨" },
                { threshold: 5000, emoji: "⚡️😵‍💫⚡" },
                { threshold: 10000, emoji: "✨⚡️😱⚡✨" }
            ]
        }),
        // friend_locket_count_config: JSON.stringify({
        //     items: [
        //         { threshold: 0, icon_name: "heart" },
        //         { threshold: 1, icon_name: "heart.fill" },
        //         { threshold: 10, emoji: "🤍" },
        //         { threshold: 100, emoji: "💛" },
        //         { threshold: 500, emoji: "❤️‍🔥" },
        //         { threshold: 1000, emoji: "✨💗✨" },
        //         { threshold: 2000, emoji: "✨️⭐️✨" },
        //         { threshold: 5000, emoji: "✨💎✨" },
        //         { threshold: 10000, emoji: "✨🔐💛✨" }
        //     ]
        // }),
        new_friends_monitoring_enabled: "true",
        improved_friend_suggestions: "true",
        show_friend_suggestions_by_default: "true",
        emoji_friend_suggestions: "true",
        prompt_contact_permissions_on_search: "true",
        populate_phone_numbers_from_suggest_friends: "true",
        hide_friends_enabled: "false",
        hide_invite_links: "false",
        hide_skip_contacts: "true",
        show_all_contacts: "true",
        show_invite_suggestions: "true",
        show_no_friends_bottom_sheet: "false",
        signup_allow_skip_add_friends: "true"
    });

    // ============================================================
    // 5. MOMENTS, STREAK, CHAT & TƯƠNG TÁC
    // ============================================================
    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0;
        streak.minimum_display_count = 0;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) { }

    Object.assign(obj.entries, {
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
    });

    // ============================================================
    // 6. WIDGET, THÔNG BÁO & GIAO DIỆN (JOURNAL / PROFILE)
    // ============================================================
    Object.assign(obj.entries, {
        widget_frame_event_max_images: "5",
        android_widget_frame_event_enabled: "true",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_stale_state_enabled: "false",
        widget_last_sent_indicator: "false",
        widget_sync_token_reload_mode: "clearTokenNever",
        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",
        journal_settings: JSON.stringify({
            debug_menu_enabled: false,
            focus_animation: true,
            compact_header: true,
            friends_button: true,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: { location: true, music: true, static_content: true, weather: true }
        }),
        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true"
    });

    // ============================================================
    // 7. HỆ THỐNG, CACHE & STORAGE CDN
    // ============================================================
    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({
            "firebasestorage.googleapis.com": "cdn.locketcamera.com"
        }),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        image_cache_max_age_sec: "157680000",
        image_cache_max_size: "400000000",
        history_cache_age_days: "1000",
        user_cache_max_age_sec: "691200",
        friends_cache_max_age_sec: "2592000",
        image_fetch_cache: "true",
        image_cache_use_shared: "true",
        use_doc_dir_for_image_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        // Temporarily disabled for the persistence check; this is not a Firebase SDK setting.
        // refresh_interval: "60",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
        share_history_prompt_enabled: "false",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true"
    });

    // ============================================================
    // 8. OVERLAY & CUSTOM CAPTIONS
    // ============================================================
    Object.assign(obj.entries, {
        overlay_navigator_enabled: "true",
        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
        captions_enabled: "true",
        music_caption_enabled: "true",
        music_caption_song_preview_enabled: "true",
        link_caption_link_enabled: "true",
        overlay_dynamic_captions: JSON.stringify([
            "standard", "poll", "color_palette", "review", "music", "location",
            "weather", "time", "streak", "star_sign", "party_time", "locket_count",
            "good_morning", "goodnight", "ootd", "miss_you", "custom", "phunu_2010", "halloween_2026"
        ]),
        overlay_items: JSON.stringify([
            {
                section: "🎨 General",
                items: [
                    { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
                    { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
                    { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
                    { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
                    { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
                    { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
                    { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
                    { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
                    { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
                    { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
                    { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } }
                ]
            },
            {
                section: "🎨 loivathao",
                items: [
                    { overlay_id: "caption:autumn_2026", source: "remote", caption: { background: { colors: ["#FFF3D8", "#EEC68C"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "ngynloi", localized_text: { en: "ngynloi", vn: "ngynloi" }, text_color: "#533216", type: "static_content" } },
                    { overlay_id: "caption:i_love_you", source: "remote", caption: { background: { colors: ["#FFF0F5", "#F7D2E1"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "nthao", text_color: "#66334C", type: "static_content" } },
                    { overlay_id: "caption:hom_nay_thuong_nthao", source: "remote", caption: { background: { colors: ["#8388BF", "#A5A9D6", "#BDD1EB"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Thế giới nhỏ của ngloi", localized_text: { en: "Thế giới nhỏ của ngloi", vn: "Thế giới nhỏ của ngloi" }, text_color: "#1B1933", type: "static_content" } },
                    { overlay_id: "caption:the_gioi_nho_nthao", source: "remote", caption: { background: { colors: ["#8275B8", "#A89AD8", "#C3B1E1"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Thế giới nhỏ của nthao", localized_text: { en: "Thế giới nhỏ của nthao", vn: "Thế giới nhỏ của nthao" }, text_color: "#10091C", type: "static_content" } }
                ]
            },
            {
                section: "🌸 Happy Day",
                items: [
                    { overlay_id: "caption:happy_day_new_year", source: "remote", caption: { background: { colors: ["#E6DDF8", "#F7EDFC"] }, icon: { data: "🎉", type: "emoji" }, max_lines: 1, text: "Happy New Year", text_color: "#49316D", type: "static_content" } },
                    { overlay_id: "caption:happy_day_new_year_eve", source: "remote", caption: { background: { colors: ["#F7D8E7", "#E6DEF6"] }, icon: { data: "🎆", type: "emoji" }, max_lines: 1, text: "Chào năm mới", text_color: "#593453", type: "static_content" } },
                    { overlay_id: "caption:happy_day_midnight_moment", source: "remote", caption: { background: { colors: ["#56377A", "#342A60"] }, icon: { data: "🎆", type: "emoji" }, max_lines: 1, text: "Khoảnh khắc giao thừa", text_color: "#FFF1DD", type: "static_content" } },
                    { overlay_id: "caption:happy_day_last_night", source: "remote", caption: { background: { colors: ["#343456", "#583658"] }, icon: { data: "🎇", type: "emoji" }, max_lines: 1, text: "Đêm cuối của năm", text_color: "#FFF0DA", type: "static_content" } },
                    { overlay_id: "caption:happy_day_bright_start", source: "remote", caption: { background: { colors: ["#F9BE85", "#FFE6AD"] }, icon: { data: "🌅", type: "emoji" }, max_lines: 1, text: "Khởi đầu rực rỡ", text_color: "#64301F", type: "static_content" } },
                    { overlay_id: "caption:happy_day_peaceful_new_year", source: "remote", caption: { background: { colors: ["#D6E6F4", "#FAEDE0"] }, icon: { data: "🕊️", type: "emoji" }, max_lines: 1, text: "Một năm mới bình an", text_color: "#364966", type: "static_content" } },
                    { overlay_id: "caption:happy_day_lunar_new_year", source: "remote", caption: { background: { colors: ["#C52B40", "#A72134"] }, icon: { data: "🧧", type: "emoji" }, max_lines: 1, text: "Chúc mừng năm mới", text_color: "#FFF6E3", type: "static_content" } },
                    { overlay_id: "caption:happy_day_prosperity", source: "remote", caption: { background: { colors: ["#A42132", "#781826"] }, icon: { data: "🧧", type: "emoji" }, max_lines: 1, text: "Cung hỷ phát tài", text_color: "#FFF0B4", type: "static_content" } },
                    { overlay_id: "caption:happy_day_good_health", source: "remote", caption: { background: { colors: ["#F5D995", "#FFEDC5"] }, icon: { data: "🌼", type: "emoji" }, max_lines: 1, text: "An khang thịnh vượng", text_color: "#644018", type: "static_content" } },
                    { overlay_id: "caption:happy_day_wishes_come_true", source: "remote", caption: { background: { colors: ["#E8DDD1", "#FFF0D9"] }, icon: { data: "✨", type: "emoji" }, max_lines: 1, text: "Vạn sự như ý", text_color: "#5B3A2E", type: "static_content" } },
                    { overlay_id: "caption:happy_day_fortune_at_home", source: "remote", caption: { background: { colors: ["#F1AF79", "#FDE0AD"] }, icon: { data: "🏮", type: "emoji" }, max_lines: 1, text: "Phúc lộc đầy nhà", text_color: "#632D23", type: "static_content" } },
                    { overlay_id: "caption:happy_day_first_day_of_tet", source: "remote", caption: { background: { colors: ["#FFF8D8", "#F8E18F"] }, icon: { data: "🌼", type: "emoji" }, max_lines: 1, text: "Mùng Một Tết", text_color: "#5C4215", type: "static_content" } },
                    { overlay_id: "caption:happy_day_spring_opening", source: "remote", caption: { background: { colors: ["#FCF1EE", "#F5D9E6", "#F9EAD4"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Khai xuân", text_color: "#683745", type: "static_content" } },
                    { overlay_id: "caption:happy_day_auspicious_spring", source: "remote", caption: { background: { colors: ["#F5B6C5", "#FEE9D6"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Tân xuân cát tường", text_color: "#6B2C45", type: "static_content" } },
                    { overlay_id: "caption:happy_day_welcome_fortune", source: "remote", caption: { background: { colors: ["#B5263A", "#8F1B2E"] }, icon: { data: "🧧", type: "emoji" }, max_lines: 1, text: "Đầu năm đón lộc", text_color: "#FFF1BA", type: "static_content" } },
                    { overlay_id: "caption:happy_day_joyful_spring", source: "remote", caption: { background: { colors: ["#C8E4C4", "#F5EDC6"] }, icon: { data: "🌿", type: "emoji" }, max_lines: 1, text: "Xuân mới an vui", text_color: "#304F38", type: "static_content" } },
                    { overlay_id: "caption:happy_day_auspicious_wishes", source: "remote", caption: { background: { colors: ["#F1D28B", "#FFF0CF"] }, icon: { data: "✨", type: "emoji" }, max_lines: 1, text: "Cát tường như ý", text_color: "#624310", type: "static_content" } },
                    { overlay_id: "caption:happy_day_new_year_party", source: "remote", caption: { background: { colors: ["#F2E0C4", "#FFF3D8"] }, icon: { data: "🧧", type: "emoji" }, max_lines: 1, text: "Khai tiệc đầu năm", text_color: "#624329", type: "static_content" } },
                    { overlay_id: "caption:happy_day_lantern_festival", source: "remote", caption: { background: { colors: ["#E68C53", "#FBD1A5"] }, icon: { data: "🏮", type: "emoji" }, max_lines: 1, text: "Rằm tháng Giêng", text_color: "#532718", type: "static_content" } },
                    { overlay_id: "caption:happy_day_womens_day_vi", source: "remote", caption: { background: { colors: ["#DCEBE2", "#F5F3E4"] }, icon: { data: "💐", type: "emoji" }, max_lines: 1, text: "Chúc mừng 8/3", text_color: "#354E42", type: "static_content" } },
                    { overlay_id: "caption:happy_day_hung_kings_day", source: "remote", caption: { background: { colors: ["#F8EEDC", "#EAD4B3"] }, icon: { data: "🥁", type: "emoji" }, max_lines: 1, text: "Nhớ ngày Giỗ Tổ", text_color: "#51402A", type: "static_content" } },
                    { overlay_id: "caption:happy_day_reunification_day", source: "remote", caption: { background: { colors: ["#B94336", "#9F302B"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "Chúc mừng ngày 30/4", text_color: "#FFF5E6", type: "static_content" } },
                    { overlay_id: "caption:happy_day_holiday_break", source: "remote", caption: { background: { colors: ["#DDF3F1", "#E5F2F8", "#F8E7C8"] }, icon: { data: "🧳", type: "emoji" }, max_lines: 1, text: "Kỳ nghỉ vui vẻ", text_color: "#294752", type: "static_content" } },
                    { overlay_id: "caption:happy_day_vesak", source: "remote", caption: { background: { colors: ["#F6DAE8", "#FCF0ED"] }, icon: { data: "🪷", type: "emoji" }, max_lines: 1, text: "Chúc mừng lễ Phật Đản", text_color: "#673B50", type: "static_content" } },
                    { overlay_id: "caption:happy_day_childrens_day", source: "remote", caption: { background: { colors: ["#F8D5E0", "#FFEAF0"] }, icon: { data: "🎈", type: "emoji" }, max_lines: 1, text: "Chúc mừng ngày Thiếu nhi", text_color: "#673548", type: "static_content" } },
                    { overlay_id: "caption:happy_day_doan_ngo", source: "remote", caption: { background: { colors: ["#EDF3D8", "#D9E9CC", "#F8ECCF"] }, icon: { data: "🍃", type: "emoji" }, max_lines: 1, text: "Tết Đoan Ngọ", text_color: "#3D4B2C", type: "static_content" } },
                    { overlay_id: "caption:happy_day_vu_lan", source: "remote", caption: { background: { colors: ["#F7E9EF", "#EFD8E1", "#E8E0F2"] }, icon: { data: "🌹", type: "emoji" }, max_lines: 1, text: "Mùa Vu Lan", text_color: "#5C354B", type: "static_content" } },
                    { overlay_id: "caption:happy_day_national_day", source: "remote", caption: { background: { colors: ["#D32E40", "#AA192D"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "Chúc mừng lễ Quốc khánh", text_color: "#FFF6E1", type: "static_content" } },
                    { overlay_id: "caption:happy_day_back_to_school", source: "remote", caption: { background: { colors: ["#FFF2CB", "#F9E5AA", "#E4EDF7"] }, icon: { data: "✏️", type: "emoji" }, max_lines: 1, text: "Chào năm học mới", text_color: "#524020", type: "static_content" } },
                    { overlay_id: "caption:happy_day_mid_autumn", source: "remote", caption: { background: { colors: ["#DDA761", "#F6D59B"] }, icon: { data: "🥮", type: "emoji" }, max_lines: 1, text: "Trung Thu vui vẻ", text_color: "#513219", type: "static_content" } },
                    { overlay_id: "caption:happy_day_mid_autumn_reunion", source: "remote", caption: { background: { colors: ["#DED5EE", "#F1E2BD"] }, icon: { data: "🌕", type: "emoji" }, max_lines: 1, text: "Trăng tròn đoàn viên", text_color: "#473151", type: "static_content" } },
                    { overlay_id: "caption:happy_day_vietnamese_womens_day", source: "remote", caption: { background: { colors: ["#FCE8ED", "#F5D9E4", "#E9F0E4"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Chúc mừng 20/10", text_color: "#66394D", type: "static_content" } },
                    { overlay_id: "caption:happy_day_vietnamese_teachers_day", source: "remote", caption: { background: { colors: ["#DDE8D6", "#F3F2E4"] }, icon: { data: "📚", type: "emoji" }, max_lines: 1, text: "Chúc mừng 20/11", text_color: "#2C4738", type: "static_content" } },
                    { overlay_id: "caption:happy_day_valentines_day", source: "remote", caption: { background: { colors: ["#EDA6BC", "#FFE2E9"] }, icon: { data: "💌", type: "emoji" }, max_lines: 1, text: "Happy Valentine’s Day", text_color: "#681D3B", type: "static_content" } },
                    { overlay_id: "caption:happy_day_womens_day_en", source: "remote", caption: { background: { colors: ["#E0D6F0", "#F3EAF9"] }, icon: { data: "💐", type: "emoji" }, max_lines: 1, text: "Happy Women’s Day", text_color: "#4C3666", type: "static_content" } },
                    { overlay_id: "caption:happy_day_april_fools_day", source: "remote", caption: { background: { colors: ["#D1EAF5", "#EAF5FA"] }, icon: { data: "🐟", type: "emoji" }, max_lines: 1, text: "April Fools’ Day", text_color: "#2E485B", type: "static_content" } },
                    { overlay_id: "caption:happy_day_easter", source: "remote", caption: { background: { colors: ["#F8E4A8", "#FFF5D3"] }, icon: { data: "🐣", type: "emoji" }, max_lines: 1, text: "Happy Easter", text_color: "#58471F", type: "static_content" } },
                    { overlay_id: "caption:happy_day_mothers_day", source: "remote", caption: { background: { colors: ["#FCECF0", "#F4D8E2", "#FAEBDE"] }, icon: { data: "💐", type: "emoji" }, max_lines: 1, text: "Happy Mother’s Day", text_color: "#65374C", type: "static_content" } },
                    { overlay_id: "caption:happy_day_pride", source: "remote", caption: { background: { colors: ["#EADFF9", "#F8DDEB", "#FCEDC7"] }, icon: { data: "🌈", type: "emoji" }, max_lines: 1, text: "Happy Pride", text_color: "#503763", type: "static_content" } },
                    { overlay_id: "caption:happy_day_lgbt_day", source: "remote", caption: { background: { colors: ["#F7DADF", "#FBE6CD", "#FCF1C8", "#DDEFE0", "#DCE9F8", "#EADCF7"] }, icon: { data: "🏳️‍🌈", type: "emoji" }, max_lines: 1, text: "Happy LGBT Day", text_color: "#453651", type: "static_content" } },
                    { overlay_id: "caption:happy_day_friendship_day", source: "remote", caption: { background: { colors: ["#F8E7CF", "#F5EDD9", "#DDECE7"] }, icon: { data: "🤝", type: "emoji" }, max_lines: 1, text: "Happy Friendship Day", text_color: "#4E3F33", type: "static_content" } },
                    { overlay_id: "caption:happy_day_halloween", source: "remote", caption: { background: { colors: ["#F0A252", "#F8C97F"] }, icon: { data: "🎃", type: "emoji" }, max_lines: 1, text: "Happy Halloween", text_color: "#4C2330", type: "static_content" } },
                    { overlay_id: "caption:happy_day_thanksgiving", source: "remote", caption: { background: { colors: ["#E9CBA4", "#F7E9D3"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Happy Thanksgiving", text_color: "#563925", type: "static_content" } },
                    { overlay_id: "caption:happy_day_christmas_eve", source: "remote", caption: { background: { colors: ["#F1E5D1", "#FFF4DB"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Christmas Eve", text_color: "#534333", type: "static_content" } },
                    { overlay_id: "caption:happy_day_christmas", source: "remote", caption: { background: { colors: ["#3F745C", "#2F634D"] }, icon: { data: "🎄", type: "emoji" }, max_lines: 1, text: "Merry Christmas", text_color: "#FFF8EA", type: "static_content" } },
                    { overlay_id: "caption:happy_day_peaceful_christmas", source: "remote", caption: { background: { colors: ["#DDE9F1", "#CDA55B"] }, icon: { data: "🔔", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", text_color: "#2A3D50", type: "static_content" } },
                    { overlay_id: "caption:happy_day_happy_holidays", source: "remote", caption: { background: { colors: ["#E5F0F8", "#ECE6F6", "#FBF0D7"] }, icon: { data: "✨", type: "emoji" }, max_lines: 1, text: "Happy Holidays", text_color: "#3A425D", type: "static_content" } },
                    { overlay_id: "caption:happy_day_year_end_party", source: "remote", caption: { background: { colors: ["#E8D5E8", "#F6E8F2"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Tiệc tất niên", text_color: "#533654", type: "static_content" } },
                    { overlay_id: "caption:happy_day_world_teachers_day", source: "remote", caption: { background: { colors: ["#F9E3E1", "#F6ECDE", "#E2ECD9"] }, icon: { data: "🍎", type: "emoji" }, max_lines: 1, text: "Happy Teacher's Day", text_color: "#56403C", type: "static_content" } },
                    { overlay_id: "caption:happy_day_birthday_en", source: "remote", caption: { background: { colors: ["#EDD9F4", "#FAEDF7"] }, icon: { data: "🎂", type: "emoji" }, max_lines: 1, text: "Happy Birthday", text_color: "#61416A", type: "static_content" } },
                    { overlay_id: "caption:happy_day_bright_birthday", source: "remote", caption: { background: { colors: ["#F4B4CF", "#FDDB9A"] }, icon: { data: "🎂", type: "emoji" }, max_lines: 1, text: "Tuổi mới rực rỡ", text_color: "#65314D", type: "static_content" } },
                    { overlay_id: "caption:happy_day_birthday_vi", source: "remote", caption: { background: { colors: ["#F596A4", "#FBC2AF"] }, icon: { data: "🎈", type: "emoji" }, max_lines: 1, text: "Chúc mừng sinh nhật", text_color: "#63283A", type: "static_content" } },
                    { overlay_id: "caption:happy_day_anniversary", source: "remote", caption: { background: { colors: ["#F7E9D0", "#F6E3E6", "#EEE2F2"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Happy Anniversary", text_color: "#593C51", type: "static_content" } },
                    { overlay_id: "caption:happy_day_engagement", source: "remote", caption: { background: { colors: ["#E8F0F8", "#E7E2F5", "#F4EBF7"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Happy Engagement", text_color: "#434361", type: "static_content" } },
                    { overlay_id: "caption:happy_day_wedding", source: "remote", caption: { background: { colors: ["#F7DCE7", "#FFF3EB"] }, icon: { data: "💒", type: "emoji" }, max_lines: 1, text: "Happy Wedding", text_color: "#633849", type: "static_content" } },
                    { overlay_id: "caption:happy_day_blessed_union", source: "remote", caption: { background: { colors: ["#E2D5F4", "#F7DDE7"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Duyên lành kết đôi", text_color: "#503661", type: "static_content" } },
                    { overlay_id: "caption:happy_day_here_with_you", source: "remote", caption: { background: { colors: ["#F2DEE3", "#FBF1EB"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "Nơi này có anh", text_color: "#684453", type: "static_content" } },
                    { overlay_id: "caption:happy_day_lifelong_happiness", source: "remote", caption: { background: { colors: ["#F1CBD6", "#FFF1DC"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Trăm năm hạnh phúc", text_color: "#69364C", type: "static_content" } },
                    { overlay_id: "caption:happy_day_graduation", source: "remote", caption: { background: { colors: ["#7D9CCD", "#B3C8E8"] }, icon: { data: "🎓", type: "emoji" }, max_lines: 1, text: "Chúc mừng tốt nghiệp", text_color: "#182C4B", type: "static_content" } },
                    { overlay_id: "caption:happy_day_exam_good_luck", source: "remote", caption: { background: { colors: ["#E6F2D9", "#D7EBD6", "#F5EFCF"] }, icon: { data: "🍀", type: "emoji" }, max_lines: 1, text: "Thi tốt nhé", text_color: "#355139", type: "static_content" } },
                    { overlay_id: "caption:happy_day_passed_exam", source: "remote", caption: { background: { colors: ["#F0E1B7", "#FFF6D9"] }, icon: { data: "📝", type: "emoji" }, max_lines: 1, text: "Qua môn ròi aaaa", text_color: "#554224", type: "static_content" } },
                    { overlay_id: "caption:happy_day_congratulations", source: "remote", caption: { background: { colors: ["#E9DFF8", "#F6DFED", "#FBECCA"] }, icon: { data: "🎊", type: "emoji" }, max_lines: 1, text: "Congratulations", text_color: "#513762", type: "static_content" } },
                    { overlay_id: "caption:happy_day_unmatched", source: "remote", caption: { background: { colors: ["#521D2D", "#29151F"] }, icon: { data: "🐉", type: "emoji" }, max_lines: 1, text: "Thiên hạ vô song", text_color: "#F4CE82", type: "static_content" } }
                ]
            },
            {
                section: "Slogan",
                items: [
                    { overlay_id: "caption:slogan_top", source: "remote", caption: { background: { colors: ["#F5D38A", "#FFF1D2"] }, icon: { data: "🏆", type: "emoji" }, max_lines: 1, text: "Đỉnh nóc kịch trần", text_color: "#52330F", type: "static_content" } },
                    { overlay_id: "caption:slogan_annoyed", source: "remote", caption: { background: { colors: ["#E1D7F0", "#F2E8F5"] }, icon: { data: "🙄", type: "emoji" }, max_lines: 1, text: "Khó chệu vô cùng", text_color: "#4D3564", type: "static_content" } },
                    { overlay_id: "caption:slogan_innocent", source: "remote", caption: { background: { colors: ["#CFE6FC", "#ECF6FF"] }, icon: { data: "😇", type: "emoji" }, max_lines: 1, text: "Đã làm gì đâu", text_color: "#294D74", type: "static_content" } },
                    { overlay_id: "caption:slogan_too_soon", source: "remote", caption: { background: { colors: ["#F2C1CB", "#FBE1D6"] }, icon: { data: "🤨", type: "emoji" }, max_lines: 1, text: "Thân chưa mà giỡn kiểu đó", text_color: "#683040", type: "static_content" } },
                    { overlay_id: "caption:slogan_respect", source: "remote", caption: { background: { colors: ["#B9DCD2", "#E0F1E5"] }, icon: { data: "🫡", type: "emoji" }, max_lines: 1, text: "Ra đường em nể mỗi anh", text_color: "#214B42", type: "static_content" } },
                    { overlay_id: "caption:slogan_right_or_wrong", source: "remote", caption: { background: { colors: ["#E2D8F1", "#F5EAF8"] }, icon: { data: "🧐", type: "emoji" }, max_lines: 1, text: "Đúng nhận sai cãi", text_color: "#4E3A65", type: "static_content" } },
                    { overlay_id: "caption:slogan_nonsense", source: "remote", caption: { background: { colors: ["#E8B5D7", "#F9DBEB"] }, icon: { data: "🫢", type: "emoji" }, max_lines: 1, text: "Ăn nói xà lơ", text_color: "#652C58", type: "static_content" } },
                    { overlay_id: "caption:slogan_trial", source: "remote", caption: { background: { colors: ["#F4BD99", "#FFE5B6"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Kiếp nạn thứ 82", text_color: "#673820", type: "static_content" } },
                    { overlay_id: "caption:slogan_unsaid", source: "remote", caption: { background: { colors: ["#C4CEE1", "#E6EAF3"] }, icon: { data: "🤐", type: "emoji" }, max_lines: 1, text: "Còn nhiều cái chưa thèm nói", text_color: "#34405D", type: "static_content" } },
                    { overlay_id: "caption:slogan_sos", source: "remote", caption: { background: { colors: ["#AD253A", "#771F35"] }, icon: { data: "🆘", type: "emoji" }, max_lines: 1, text: "Ét ô ét", text_color: "#FFF0E8", type: "static_content" } },
                    { overlay_id: "caption:slogan_ba_tho", source: "remote", caption: { background: { colors: ["#E8CFF4", "#FBE8CB"] }, icon: { data: "🫵", type: "emoji" }, max_lines: 1, text: "Bà Thơ ơi", text_color: "#5B3C68", type: "static_content" } },
                    { overlay_id: "caption:slogan_failed", source: "remote", caption: { background: { colors: ["#D3E4F4", "#EEF4FA"] }, icon: { data: "🥲", type: "emoji" }, max_lines: 1, text: "Tôi thất bại rồi mọi người ạ", text_color: "#354A64", type: "static_content" } },
                    { overlay_id: "caption:slogan_ten_points", source: "remote", caption: { background: { colors: ["#F3A4B7", "#FFDDDA"] }, icon: { data: "💯", type: "emoji" }, max_lines: 1, text: "10 điểm không có nhưng", text_color: "#641B35", type: "static_content" } },
                    { overlay_id: "caption:slogan_diligent", source: "remote", caption: { background: { colors: ["#D8E6A9", "#F6F1CE"] }, icon: { data: "💪", type: "emoji" }, max_lines: 1, text: "Cần cù bù siêng năng", text_color: "#394B25", type: "static_content" } }
                ]
            }

        ])
    });
}

var responseEntries = obj.entries || {};
var responseCameraRoll = {};
try { responseCameraRoll = JSON.parse(responseEntries.camera_roll || "{}") || {}; } catch (e) { }
console.log("[locket_rc] output durations (seconds) " + JSON.stringify({
    camera_roll_video_max_duration: responseEntries.camera_roll_video_max_duration == null
        ? null : responseEntries.camera_roll_video_max_duration,
    camera_roll_max_duration: responseCameraRoll.max_duration == null
        ? null : responseCameraRoll.max_duration,
    camera_roll_trim_max_duration: responseCameraRoll.trim_max_duration == null
        ? null : responseCameraRoll.trim_max_duration
}));
$done({ body: JSON.stringify(obj) });
