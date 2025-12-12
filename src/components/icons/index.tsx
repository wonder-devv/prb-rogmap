import React from 'react'

export interface IIconProps {
  color: string
  height?: number
  width?: number
  ignoreWrapper?: boolean
  wrapperStyle?: React.CSSProperties
}

export type IconComponent = React.FC<IIconProps>

function createIconFactory(svg: string, displayName: string): IconComponent {
  function SvgIcon({ height, width, color, ignoreWrapper, wrapperStyle }: IIconProps) {
    const customHeight = !!height ? { display: 'inline-block', height } : {}
    const wrapperStyles = { ...customHeight, ...wrapperStyle }

    return !!ignoreWrapper ? (
      <span style={wrapperStyles} dangerouslySetInnerHTML={{ __html: svg }}></span>
    ) : (
      <svg
        width={height ?? '100%'}
        height={width ?? '100%'}
        color={color}
        dangerouslySetInnerHTML={{ __html: svg }}
      ></svg>
    )
  }

  SvgIcon.displayName = displayName

  return SvgIcon
}

export default {
  ic_4_2_1: createIconFactory(require('./ic_4_2_1').default, 'ic_4_2_1'),
  ic_about_mission_collage: createIconFactory(
    require('./ic_about_mission_collage').default,
    'ic_about_mission_collage',
  ),
  ic_advisors_collage: createIconFactory(
    require('./ic_advisors_collage').default,
    'ic_advisors_collage',
  ),
  ic_application: createIconFactory(require('./ic_application').default, 'ic_application'),
  ic_app_header_decals: createIconFactory(
    require('./ic_app_header_decals').default,
    'ic_app_header_decals',
  ),
  ic_app_header_decals_2: createIconFactory(
    require('./ic_app_header_decals_2').default,
    'ic_app_header_decals_2',
  ),
  ic_arrow_back_blue: createIconFactory(
    require('./ic_arrow_back_blue').default,
    'ic_arrow_back_blue',
  ),
  ic_arrow_left: createIconFactory(require('./ic_arrow_left').default, 'ic_arrow_left'),
  ic_arrow_right: createIconFactory(require('./ic_arrow_right').default, 'ic_arrow_right'),
  ic_arrow_right_blue: createIconFactory(
    require('./ic_arrow_right_blue').default,
    'ic_arrow_right_blue',
  ),
  ic_arrow_right_grey: createIconFactory(
    require('./ic_arrow_right_grey').default,
    'ic_arrow_right_grey',
  ),
  ic_bank: createIconFactory(require('./ic_bank').default, 'ic_bank'),
  ic_captcha_checked: createIconFactory(
    require('./ic_captcha_checked').default,
    'ic_captcha_checked',
  ),
  ic_captcha_unchecked: createIconFactory(
    require('./ic_captcha_unchecked').default,
    'ic_captcha_unchecked',
  ),
  ic_card_onboarding: createIconFactory(
    require('./ic_card_onboarding').default,
    'ic_card_onboarding',
  ),
  ic_card_onboarding_blue: createIconFactory(
    require('./ic_card_onboarding_blue').default,
    'ic_card_onboarding_blue',
  ),
  ic_chat_bubble: createIconFactory(require('./ic_chat_bubble').default, 'ic_chat_bubble'),
  ic_check: createIconFactory(require('./ic_check').default, 'ic_check'),
  ic_checkbox_green_checked: createIconFactory(
    require('./ic_checkbox_green_checked').default,
    'ic_checkbox_green_checked',
  ),
  ic_checkbox_green_unchecked: createIconFactory(
    require('./ic_checkbox_green_unchecked').default,
    'ic_checkbox_green_unchecked',
  ),
  ic_check_large: createIconFactory(require('./ic_check_large').default, 'ic_check_large'),
  ic_chevron_right_grey: createIconFactory(
    require('./ic_chevron_right_grey').default,
    'ic_chevron_right_grey',
  ),
  ic_chevron_right_blue: createIconFactory(
    require('./ic_chevron_right_blue').default,
    'ic_chevron_right_blue',
  ),
  ic_close_btn: createIconFactory(require('./ic_close_btn').default, 'ic_close_btn'),
  ic_download: createIconFactory(require('./ic_download').default, 'ic_download'),
  ic_form_error: createIconFactory(require('./ic_form_error').default, 'ic_form_error'),
  ic_green_plus: createIconFactory(require('./ic_green_plus').default, 'ic_green_plus'),
  ic_homepage_cards_ellipse: createIconFactory(
    require('./ic_homepage_cards_ellipse').default,
    'ic_homepage_cards_ellipse',
  ),
  ic_homepage_cards_circle: createIconFactory(
    require('./ic_homepage_cards_circle').default,
    'ic_homepage_cards_circle',
  ),
  ic_homepage_cards_dot: createIconFactory(
    require('./ic_homepage_cards_dot').default,
    'ic_homepage_cards_dot',
  ),
  ic_homepage_cards_square: createIconFactory(
    require('./ic_homepage_cards_square').default,
    'ic_homepage_cards_square',
  ),
  ic_info: createIconFactory(require('./ic_info').default, 'ic_info'),

  // TODO: REMOVE AFTER BETA
  ic_left_connector: createIconFactory(require('./ic_left_connector').default, 'ic_left_connector'),
  ic_lock: createIconFactory(require('./ic_lock').default, 'ic_lock'),
  ic_unlock: createIconFactory(require('./ic_unlock').default, 'ic_unlock'),
  ic_unlock_large_bg: createIconFactory(
    require('./ic_unlock_large_bg').default,
    'ic_unlock_large_bg',
  ),
  ic_logo: createIconFactory(require('./ic_logo').default, 'ic_logo'),
  ic_check_large_bg: createIconFactory(require('./ic_check_large_bg').default, 'ic_check_large_bg'),
  ic_logo_progress: createIconFactory(require('./ic_logo_progress').default, 'ic_logo_progress'),
  ic_meet_our_team: createIconFactory(require('./ic_meet_our_team').default, 'ic_meet_our_team'),
  ic_menu_avatar: createIconFactory(require('./ic_menu_avatar').default, 'ic_menu_avatar'),
  ic_menu_indicator: createIconFactory(require('./ic_menu_indicator').default, 'ic_menu_indicator'),
  ic_menu_logo: createIconFactory(require('./ic_menu_logo').default, 'ic_menu_logo'),
  ic_menu_separator: createIconFactory(require('./ic_menu_separator').default, 'ic_menu_separator'),
  ic_our_mission_mobile_bottom_right: createIconFactory(
    require('./ic_our_mission_mobile_bottom_right').default,
    'ic_our_mission_mobile_bottom_right',
  ),
  ic_our_mission_mobile_left: createIconFactory(
    require('./ic_our_mission_mobile_left').default,
    'ic_our_mission_mobile_left',
  ),
  ic_our_mission_mobile_right: createIconFactory(
    require('./ic_our_mission_mobile_right').default,
    'ic_our_mission_mobile_right',
  ),
  ic_phone_onboarding: createIconFactory(
    require('./ic_phone_onboarding').default,
    'ic_phone_onboarding',
  ),
  ic_plane_onboarding: createIconFactory(
    require('./ic_plane_onboarding').default,
    'ic_plane_onboarding',
  ),
  ic_radio_checked: createIconFactory(require('./ic_radio_checked').default, 'ic_radio_checked'),
  ic_radio_disabled: createIconFactory(require('./ic_radio_disabled').default, 'ic_radio_disabled'),
  ic_radio_unchecked: createIconFactory(
    require('./ic_radio_unchecked').default,
    'ic_radio_unchecked',
  ),

  // TODO: REMOVE AFTER BETA
  ic_right_connector: createIconFactory(
    require('./ic_right_connector').default,
    'ic_right_connector',
  ),

  ic_scan: createIconFactory(require('./ic_scan').default, 'ic_scan'),
  ic_sign_in_collage: createIconFactory(
    require('./ic_sign_in_collage').default,
    'ic_sign_in_collage',
  ),
  ic_sign_in_ellipse: createIconFactory(
    require('./ic_sign_in_ellipse').default,
    'ic_sign_in_ellipse',
  ),
  ic_sign_in_rewards: createIconFactory(
    require('./ic_sign_in_rewards').default,
    'ic_sign_in_rewards',
  ),
  ic_sign_in_share_link: createIconFactory(
    require('./ic_sign_in_share_link').default,
    'ic_sign_in_share_link',
  ),
  ic_shield_green: createIconFactory(require('./ic_shield_green').default, 'ic_shield_green'),
  ic_signout: createIconFactory(require('./ic_signout').default, 'ic_signout'),
  ic_star: createIconFactory(require('./ic_star').default, 'ic_star'),

  // TODO: REMOVE AFTER BETA
  ic_timer: createIconFactory(require('./ic_timer').default, 'ic_timer'),
  ic_tooltip_dark: createIconFactory(require('./ic_tooltip_dark').default, 'ic_tooltip_dark'),
  ic_tooltip: createIconFactory(require('./ic_tooltip').default, 'ic_tooltip'),
  ic_trash: createIconFactory(require('./ic_trash').default, 'ic_trash'),
  ic_upload: createIconFactory(require('./ic_upload').default, 'ic_upload'),
  ic_user_blue: createIconFactory(require('./ic_user_blue').default, 'ic_user_blue'),
  ic_user_green: createIconFactory(require('./ic_user_green').default, 'ic_user_green'),
  ic_user_pink: createIconFactory(require('./ic_user_pink').default, 'ic_user_pink'),
  ic_v_logo_simple: createIconFactory(require('./ic_v_logo_simple').default, 'ic_v_logo_simple'),
  ic_v_logo_with_background: createIconFactory(
    require('./ic_v_logo_with_background').default,
    'ic_v_logo_with_background',
  ),
  ic_vital_spinner_ease: createIconFactory(
    require('./ic_vital_spinner_ease').default,
    'ic_vital_spinner_ease',
  ),
  ic_vital_spinner: createIconFactory(require('./ic_vital_spinner').default, 'ic_vital_spinner'),
  ic_warning: createIconFactory(require('./ic_warning').default, 'ic_warning'),

  // Homepage:
  ic_doordash: createIconFactory(require('./ic_doordash').default, 'ic_doordash'),
  ic_fandango: createIconFactory(require('./ic_fandango').default, 'ic_fandango'),
  ic_homepage_logo: createIconFactory(require('./ic_homepage_logo').default, 'ic_homepage_logo'),
  ic_hellofresh: createIconFactory(require('./ic_hellofresh').default, 'ic_hellofresh'),
  ic_lyft: createIconFactory(require('./ic_lyft').default, 'ic_lyft'),
  ic_priceless: createIconFactory(require('./ic_priceless').default, 'ic_priceless'),
  ic_shoprunner: createIconFactory(require('./ic_shoprunner').default, 'ic_shoprunner'),
} as Record<string, IconComponent>
