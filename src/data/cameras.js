export const INITIAL_CAMERAS = [
  { id: 1, name: 'Front Entrance', ip: '192.168.1.101', streamUrl: 'rtsp://192.168.1.101:554/stream1', protocol: 'RTSP', resolution: '1920x1080', group: 'Entrance', status: 'online' },
  { id: 2, name: 'Parking Lot A', ip: '192.168.1.102', streamUrl: 'rtsp://192.168.1.102:554/stream1', protocol: 'RTSP', resolution: '1920x1080', group: 'Outdoor', status: 'online' },
  { id: 3, name: 'Lobby', ip: '192.168.1.103', streamUrl: 'rtsp://192.168.1.103:554/stream1', protocol: 'RTSP', resolution: '1280x720', group: 'Indoor', status: 'online' },
  { id: 4, name: 'Server Room', ip: '192.168.1.104', streamUrl: 'http://192.168.1.104:8080/video', protocol: 'HTTP', resolution: '1280x720', group: 'Indoor', status: 'offline' },
  { id: 5, name: 'Rear Exit', ip: '192.168.1.105', streamUrl: 'rtsp://192.168.1.105:554/stream1', protocol: 'RTSP', resolution: '1920x1080', group: 'Entrance', status: 'online' },
  { id: 6, name: 'Parking Lot B', ip: '192.168.1.106', streamUrl: 'rtsp://192.168.1.106:554/stream1', protocol: 'RTSP', resolution: '1920x1080', group: 'Outdoor', status: 'online' },
  { id: 7, name: 'Reception', ip: '192.168.1.107', streamUrl: 'rtsp://192.168.1.107:554/stream1', protocol: 'RTSP', resolution: '1280x720', group: 'Indoor', status: 'online' },
  { id: 8, name: 'Warehouse', ip: '192.168.1.108', streamUrl: 'rtsp://192.168.1.108:554/stream1', protocol: 'RTSP', resolution: '1920x1080', group: 'Indoor', status: 'offline' },
]

export const NETWORK_DEFAULTS = {
  gateway: '192.168.1.1',
  subnetMask: '255.255.255.0',
  dns1: '8.8.8.8',
  dns2: '8.8.4.4',
  ntpServer: 'pool.ntp.org',
  rtspPort: '554',
  httpPort: '8080',
  bandwidthLimit: '100',
}
