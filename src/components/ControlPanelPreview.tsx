import { ASSETS } from '../config/contact';

export type PanelScreenId =
  | 'dashboard'
  | 'devices'
  | 'device-overview'
  | 'device-settings'
  | 'groups'
  | 'content-live'
  | 'settings'
  | 'playlists'
  | 'epg'
  | 'broadcast'
  | 'activity'
  | 'account';

export interface PanelScreenInfo {
  id: PanelScreenId;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  bullets: string[];
}

export const PANEL_SCREENS: PanelScreenInfo[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    subtitle: 'Live overview',
    image: '/img/panel-dashboard.webp',
    description:
      'Devices online, pending approvals, blocked and expired accounts, who is watching what right now, app-version spread and recent activity.',
    bullets: [
      'Total, online, pending, blocked and expired counters',
      '"Watching now" list with the channel each user is on',
      'App-version breakdown so you know who needs updating',
    ],
  },
  {
    id: 'devices',
    title: 'Devices',
    subtitle: 'Every install, one list',
    image: '/img/panel-devices.webp',
    description:
      'Search by username, name, ID or model. Filter by status, select many and approve, block, move to a group, assign a playlist or send a command in one click.',
    bullets: [
      'Name follows the login username automatically',
      'Last seen, IP, hardware and app version per device',
      'Bulk actions on any selection',
    ],
  },
  {
    id: 'device-overview',
    title: 'Device details',
    subtitle: 'Full control of one device',
    image: '/img/panel-device-overview.webp',
    description:
      'Group, playlist, expiry date, a message shown to the user, internal notes – and the exact account the device is using, with show / copy buttons.',
    bullets: [
      'Add, change or delete the account used on the device',
      'Expiry date locks the app automatically',
      'Test login before saving',
    ],
  },
  {
    id: 'device-settings',
    title: 'Device settings',
    subtitle: 'Override only what you need',
    image: '/img/panel-device-settings.webp',
    description:
      'Tick a setting to override it for this device; unticked ones show the value inherited from its group or the global default.',
    bullets: [
      'Player engine, format, picture shape, sleep timer',
      'Proxy, User-Agent, update intervals',
      'Features, parental PIN, appearance and more',
    ],
  },
  {
    id: 'groups',
    title: 'Groups',
    subtitle: 'Manage customers in batches',
    image: '/img/panel-groups.webp',
    description:
      'Each group has its own overrides, playlist and login. A single change reaches every device in it.',
    bullets: [
      'Premium, Trial, Family – you decide',
      'Per-group server, username and password',
      'Shows the number of devices and overrides',
    ],
  },
  {
    id: 'content-live',
    title: 'Channels',
    subtitle: 'Order and hide categories',
    image: '/img/panel-content-live.webp',
    description:
      'Drag Live TV categories into your order, delete (hide) the ones you don’t want, sort A–Z or delete empty ones. The provider is never changed.',
    bullets: [
      'Layouts for everyone, a group or one device',
      'Same tools for Movies and Series',
      'Categories appear automatically from the app',
    ],
  },
  {
    id: 'settings',
    title: 'Default settings',
    subtitle: '39 settings, 9 sections',
    image: '/img/panel-settings.webp',
    description:
      'The global baseline for all devices: player, network, playlist & guide, recording, features, metadata, appearance, parental and app control.',
    bullets: [
      'Every setting validated before it is saved',
      'Secrets such as PIN and TMDB key are masked',
      'Changes sync within minutes',
    ],
  },
  {
    id: 'playlists',
    title: 'Playlists',
    subtitle: 'Xtream & M3U sources',
    image: '/img/panel-playlists.webp',
    description:
      'Store provider logins in one place and hand them to devices, groups or everyone. Test any playlist’s status, expiry date and connection count.',
    bullets: [
      'Auto-created playlists from device logins',
      'Set a default playlist for new devices',
      'Passwords never come back to the browser',
    ],
  },
  {
    id: 'epg',
    title: 'TV guide (EPG)',
    subtitle: 'Add extra guide sources',
    image: '/img/panel-epg.webp',
    description:
      'Attach XMLTV links with a name, priority and time shift and choose who receives each. Check links for channels, programmes and freshness.',
    bullets: [
      'Plain or .gz XMLTV files',
      '"Check all" and "Send update" actions',
      'See which guides each device receives',
    ],
  },
  {
    id: 'broadcast',
    title: 'Broadcast',
    subtitle: 'Message or command many devices',
    image: '/img/panel-broadcast.webp',
    description:
      'Send a command or message to everyone, a group or hand-picked devices.',
    bullets: [
      'Refresh playlist / guide, clear cache, restart, sign out',
      'Show a title and message to the viewer',
      'Delivery and success are tracked',
    ],
  },
  {
    id: 'activity',
    title: 'Activity',
    subtitle: 'Audit log',
    image: '/img/panel-activity.webp',
    description:
      'Every login, device registration and admin action with time, who and target – a complete history.',
    bullets: [
      'Know who changed what, and when',
      'Passwords never appear in the log',
      'Last 200 events at a glance',
    ],
  },
  {
    id: 'account',
    title: 'Account',
    subtitle: 'Secure admin access',
    image: '/img/panel-account.webp',
    description:
      'Change the admin username and password. Sessions use signed HttpOnly cookies with rate-limited sign-in.',
    bullets: [
      'Requires current password to change',
      'Behind HTTPS with automatic certificates',
      'Add a VPN or IP allow-list at your proxy',
    ],
  },
];

export function ControlPanelMockup({
  screenId,
}: {
  screenId: PanelScreenId;
  compact?: boolean;
}) {
  const current = PANEL_SCREENS.find((s) => s.id === screenId) ?? PANEL_SCREENS[0];

  return (
    <div className="w-full bg-[#0e1118] overflow-hidden">
      <img
        src={current.image}
        alt={`CBR TV Control Panel - ${current.title}`}
        width={1600}
        height={1000}
        loading="lazy"
        className="w-full h-auto object-cover block shadow-inner"
        onError={(e) => {
          // If image fails, fallback to og-image
          const target = e.currentTarget;
          if (target.src !== ASSETS.ogHome) {
            target.src = ASSETS.ogHome;
          }
        }}
      />
    </div>
  );
}
