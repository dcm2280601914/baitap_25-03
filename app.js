var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose')



var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api/v1/users', require('./routes/users'));
app.use('/api/v1/roles', require('./routes/roles'));
app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/categories', require('./routes/categories'));
app.use('/api/v1/inventories', require('./routes/inventory'));
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/messages', require('./routes/messages'));

//connect
mongoose.connect('mongodb://localhost:27017/NNPTUD-S4');
mongoose.connection.on('connected', function () {
  console.log("connected");
})
mongoose.connection.on('disconnected', function () {
  console.log("connected");
})


// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // Truyền thêm biến env để EJS dùng
  res.locals.env = req.app.get('env');   // ← thêm dòng này

  res.status(err.status || 500);

  // Nếu là API thì trả JSON
  if (req.originalUrl.startsWith('/api/') || req.xhr || req.headers.accept?.includes('json')) {
    res.json({
      success: false,
      error: {
        status: err.status || 500,
        message: err.message || 'Lỗi server nội bộ',
        ...(res.locals.env === 'development' && { stack: err.stack })
      }
    });
  } else {
    res.render('error', {
      status: err.status || 500,
      message: err.message,
      error: res.locals.error,   // dùng biến đã set
      env: res.locals.env        // truyền env vào template
    });
  }
});

module.exports = app;
