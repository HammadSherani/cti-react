class AlertOptions {
  constructor() {
    this.text = '';
    this.title = '';
    this.icon = 'success';
    this.timer = 5000;
    this.timerProgressBar = true;
    this.backdrop = true;
    this.confirmButtonColor = '#FAA525';
  }

  success(message) {
    this.title = 'Success!';
    this.icon = 'success';
    this.text = message;
    return this;
  }

  error(message) {
    this.title = 'Error!';
    this.icon = 'error';
    this.text = message;
    return this;
  }

  warn(message) {
    this.title = 'Warning!';
    this.icon = 'warning';
    this.text = message;
    return this;
  }
}

export default AlertOptions;
