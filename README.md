# function-bind <sup>[![Version Badge][npm-version-svg]][package-url]</sup>

[![github actions][actions-image]][actions-url]
[![coverage][codecov-image]][codecov-url]
[![License][license-image]][license-url]
[![Downloads][downloads-image]][downloads-url]

[![npm badge][npm-badge-png]][package-url]

<!--[![coverage][codecov-image]][codecov-url]-->
[![dependency status][deps-svg]][deps-url]
[![dev dependency status][dev-deps-svg]][dev-deps-url]
[![License][license-image]][license-url]
[![Downloads][downloads-image]][downloads-url]

[![npm badge][npm-badge-png]][package-url]

Implementation of function.prototype.bind

Old versions of phantomjs, Internet Explorer < 9, and node < 0.6 don't support `Function.prototype.bind`.

## Example

```js
Function.prototype.bind = require("function-bind")
```

## Installation

`npm install function-bind`

## Contributors

 - @Raynos
 - @ljharb

## MIT Licenced

[package-url]: https://npmjs.com/package/function-bind
[npm-version-svg]: https://versionbadg.es/ljharb/function-bind.svg
[deps-svg]: https://david-dm.org/ljharb/function-bind.svg
[deps-url]: https://david-dm.org/ljharb/function-bind
[dev-deps-svg]: https://david-dm.org/ljharb/function-bind/dev-status.svg
[dev-deps-url]: https://david-dm.org/ljharb/function-bind#info=devDependencies
[npm-badge-png]: https://nodei.co/npm/function-bind.png?downloads=true&stars=true
[license-image]: https://img.shields.io/npm/l/function-bind.svg
[license-url]: LICENSE
[downloads-image]: https://img.shields.io/npm/dm/function-bind.svg
[downloads-url]: https://npm-stat.com/charts.html?package=function-bind
[codecov-image]: https://codecov.io/gh/ljharb/function-bind/branch/main/graphs/badge.svg
[codecov-url]: https://app.codecov.io/gh/ljharb/function-bind/
[actions-image]: https://img.shields.io/github/check-runs/ljharb/function-bind/main
[actions-url]: https://github.com/ljharb/function-bind/actions
