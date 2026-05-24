// Local development helper to mock Telegram WebApp API when running on localhost
// This makes the app show realistic user data and allows testing without Telegram.

if (typeof window !== 'undefined' && !window.Telegram) {
  window.Telegram = {
    WebApp: {
      initData: '',
      initDataUnsafe: {
        user: {
          id: 123456,
          first_name: 'Dev',
          last_name: 'Tester',
          username: 'dev_tester',
          is_bot: false,
          is_premium: false,
          photo_url: ''
        }
      },
      ready: () => console.log('Telegram.WebApp.ready() [mock]'),
      expand: () => console.log('Telegram.WebApp.expand() [mock]'),
      close: () => console.log('Telegram.WebApp.close() [mock]'),
      sendData: (d) => console.log('Telegram.WebApp.sendData() [mock]:', d),
      MainButton: {
        text: '',
        show: () => console.log('MainButton.show() [mock]'),
        hide: () => console.log('MainButton.hide() [mock]'),
        onClick: (cb) => console.log('MainButton.onClick() [mock]')
      }
    }
  }
  console.info('Dev Telegram mock injected')
}
