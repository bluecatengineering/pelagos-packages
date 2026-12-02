# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.3.3](https://github.com/bluecatengineering/pelagos-packages/compare/%40bluecateng%2Fpelagos-charts%400.3.2...%40bluecateng%2Fpelagos-charts%400.3.3) (2026-12-02)

**Note:** Version bump only for package @bluecateng/pelagos-charts

## [0.3.2](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.3.1...@bluecateng/pelagos-charts@0.3.2) (2026-10-09)

**Note:** Version bump only for package @bluecateng/pelagos-charts

## [0.3.1](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.3.0...@bluecateng/pelagos-charts@0.3.1) (2025-11-24)

**Note:** Version bump only for package @bluecateng/pelagos-charts

## [0.3.0](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.2.0...@bluecateng/pelagos-charts@0.3.0) (2025-04-22)

### ⚠ BREAKING CHANGES

- callers must change the implementation to accept a single item.
- all previous mappers must be changed to property names:
  groupMapper -> groupMapsTo
  mapper -> mapsTo
  valueMapper -> valueMapsTo

### Features

- add option to display markers in SimpleBarChart ([8902a61](https://github.com/bluecatengineering/pelagos-packages/commit/8902a61b608c698590f1a96b9ae7df4f4d4d1f37))
- add option to specify a custom hint in SimpleBarChart ([22629d0](https://github.com/bluecatengineering/pelagos-packages/commit/22629d0d0f2bcac2d0b5c9ccee6c6e4566035a54))
- replace property mappers with names ([9aaa1b8](https://github.com/bluecatengineering/pelagos-packages/commit/9aaa1b8844f296584d7033e02d81eb7846a328aa))
- simplify custom hint parameter in ScatterChart ([6589a7f](https://github.com/bluecatengineering/pelagos-packages/commit/6589a7f0bdb1debe74da1530f834a7e7f5cf6337))

## [0.2.0](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.1.6...@bluecateng/pelagos-charts@0.2.0) (2025-03-17)

### Features

- add tooltip and click handler to MeterChart ([8cfb05b](https://github.com/bluecatengineering/pelagos-packages/commit/8cfb05ba0dddc6ac019ebbe185c021ccc031935f))

## [0.1.6](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.1.5...@bluecateng/pelagos-charts@0.1.6) (2025-02-25)

### Bug Fixes

- use Layer in MeterChart ([fd9fdd4](https://github.com/bluecatengineering/pelagos-packages/commit/fd9fdd404ee438ae46e24fb37514ef1ff4225f96))

## [0.1.5](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.1.4...@bluecateng/pelagos-charts@0.1.5) (2024-08-07)

### Bug Fixes

- don't set background-color for checked legend items ([55af779](https://github.com/bluecatengineering/pelagos-packages/commit/55af779c7a277da12302fea146d94fc9bffaa642))

## [0.1.4](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.1.3...@bluecateng/pelagos-charts@0.1.4) (2024-07-17)

### Bug Fixes

- use useRandomId from Pelagos ([ef0a5ce](https://github.com/bluecatengineering/pelagos-packages/commit/ef0a5cef477784ce4ad7818cc6100794296a1e33))

## [0.1.3](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.1.2...@bluecateng/pelagos-charts@0.1.3) (2024-06-25)

### Bug Fixes

- use a thinner mark in checkboxes ([ef31090](https://github.com/bluecatengineering/pelagos-packages/commit/ef31090a92993de52e0b2b2de31d1f6d803733d3))

## [0.1.2](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.1.1...@bluecateng/pelagos-charts@0.1.2) (2024-06-05)

### Bug Fixes

- remove obsolete defaultProps ([0b65593](https://github.com/bluecatengineering/pelagos-packages/commit/0b655931265c973169ea4c2a3bc7c42083223f3e))

## [0.1.1](https://github.com/bluecatengineering/pelagos-packages/compare/@bluecateng/pelagos-charts@0.1.0...@bluecateng/pelagos-charts@0.1.1) (2024-05-28)

### Bug Fixes

- enclose chart styles in a layer ([749560d](https://github.com/bluecatengineering/pelagos-packages/commit/749560d6975a06f2284156c53c8127c7ae94b73d))
- export timeTickFormatter ([f32ece0](https://github.com/bluecatengineering/pelagos-packages/commit/f32ece001ca2ed136f4e4dae8122f18a318a7554))

## 0.1.0 (2024-05-27)

### Features

- add chart components ([09a43aa](https://github.com/bluecatengineering/pelagos-packages/commit/09a43aaaf28168cfac90671dca07de9521933548))
