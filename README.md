# Lynx Swift Manifests

Swift Package Manager manifest repository for distributing the
[Lynx](https://github.com/lynx-family/lynx) iOS SDK.

This repository contains generated SwiftPM package manifests and resource
metadata. It does not contain the Lynx source code or binary XCFrameworks.
The binary artifacts referenced by the manifests are published in the
corresponding GitHub Release of the main Lynx repository.

## Installation

Add this package in Xcode using:

```text
https://github.com/lynx-family/lynx-spm.git
```

Or add it to `Package.swift`:

```swift
dependencies: [
    .package(
        url: "https://github.com/lynx-family/lynx-spm.git",
        exact: "x.y.z"
    )
]
```

Then select the required product, for example:

```swift
.product(name: "Lynx-Framework", package: "lynx-spm")
```

Each version tag in this repository corresponds to the same version tag in
the main Lynx repository.

## Repository Contents

- `Package.swift`: Generated SwiftPM products and binary targets.
- `Sources/LynxPackageSupport`: Resources required by Lynx.
- `spm/PackageArtifacts.json`: Artifact URLs, checksums, and source revision.

Generated files are maintained by the Lynx release workflow and should not be
edited manually.

## License

Lynx is available under the Apache License 2.0.
See the main [Lynx repository](https://github.com/lynx-family/lynx) for details.