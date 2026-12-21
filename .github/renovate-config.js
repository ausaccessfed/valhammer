const common = {
    "username": "aaf-terraform",
    "gitAuthor": "aaf-terraform <fishwhack9000+terraform@gmail.com>",
    "onboarding": false,
    "requireConfig": "optional",
    "minimumReleaseAge": "7 days",
    "automerge": false,
    "ignoreTests": false,
    "platform": "github",
    "forkProcessing": "disabled",
    "labels": [
        "dependencies"
    ],
    "lockFileMaintenance": {
        "enabled": false
    },
    "ignorePaths": [
        "**/node_modules/**",
        "**/bower_components/**",
        "**/vendor/**",
        "**/examples/**",
        "**/__tests__/**",
        "**/tests/**",
        "**/__fixtures__/**",
        "**/.terraform/**"
    ],
    "extends": [
        ":dependencyDashboard",
        ":semanticPrefixFixDepsChoreOthers",
        "group:monorepos",
        "group:recommended",
        "replacements:all",
        "workarounds:all"
    ],
    "ignorePresets": [":prHourlyLimit2"],
    "prHourlyLimit": 0,
    "prConcurrentLimit": 0,
    "commitMessageAction": "Upgrade",
    "commitMessageTopic": "{{depName}}",
    "commitMessageExtra": "{{currentVersion}} -> {{newVersion}}",
    "customManagers": [
        {
            "customType": "regex",
            "description": "Update dockerfile github releases",
            "fileMatch": ["Dockerfile"],
            "datasourceTemplate": "github-releases",
            "matchStrings": [
                "\\s*#\\s*renovate:\\s*datasource=(?<datasource>[^\\s]+)\\s*depName=(?<depName>.*?)\\s*ARG\\s.*?_VERSION\\s*=\\s*\"*(?<currentValue>.*)\"*"
            ]
        },
        {
            "customType": "regex",
            "description": "Update actionlint release version",
            "fileMatch": ["^\\.github/workflows/actionlint\\.yml$"],
            "matchStrings": [
                "#\\s*renovate:\\s*datasource=(?<datasource>[^\\s]+)\\s+depName=(?<depName>[^\\s]+)\\s+ACTIONLINT_VERSION:\\s*\"(?<currentValue>[^\"\\s]+)\""
            ]
        },
        {
            "customType": "regex",
            "fileMatch": ["Dockerfile"],
            "matchStrings": [
                "\\s*#\\s*renovate:\\s*datasource=yum\\s*repo=(?<registryUrl>[^\\s]+)\\s+(?<depName>[^\\s]+)-(?<currentValue>[^\\s-]+-[^\\s-]+)"
            ],
            "datasourceTemplate": "npm",
            "depTypeTemplate": "yum",
            "versioningTemplate": "loose",
            "registryUrlTemplate": "https://yum2npm.io/repos/{{replace '/' '/modules/' registryUrl}}/packages"
        },
        {
            "customType": "regex",
            "fileMatch": ["Dockerfile"],
            "matchStrings": [
                "#\\s*renovate:\\s*?(suite=(?<suite>.*?))?\\s*depName=(?<depName>.*?)?\\sARG .*?_VERSION=\"(?<currentValue>.*)\""
            ],
            "registryUrlTemplate": "https://deb.debian.org/debian?suite={{#if suite }}{{suite}}{{else}}stable{{/if}}&components=main,contrib,non-free&binaryArch=arm64",
            "datasourceTemplate": "deb",
            "depTypeTemplate": "debian"
        },
        {
            "customType": "regex",
            "fileMatch": ["Dockerfile"],
            "matchStrings": [
                "\\s*#\\s*renovate:\\s*datasource=(?<datasource>[^\\s]+)\\s+depName=(?<depName>[^\\s]+)\\s+versioning=(?<versioning>[^\\s]+).*\n.*=(?<currentValue>.*)"
            ]
        },
        {
            "customType": "regex",
            "description": "Update Bundler version recorded in Gemfile.lock",
            "managerFilePatterns": ["/(^|/)Gemfile\\.lock$/"],
            "matchStrings": ["\\nBUNDLED WITH\\n\\s+(?<currentValue>\\S+)"],
            "depNameTemplate": "bundler",
            "datasourceTemplate": "rubygems",
            "versioningTemplate": "ruby"
        }
    ],
    "ignoreDeps": ["ausaccessfed/workflows"],
    "packageRules": [
        {
            "matchPackageNames": ["bcrypt"],
            "matchManagers": ["bundler"],
            "sourceUrl": "https://github.com/bcrypt-ruby/bcrypt-ruby"
        },
        {
            "matchPackageNames": ["bootsnap"],
            "matchManagers": ["bundler"],
            "sourceUrl": "https://github.com/rails/bootsnap"
        },
        {
            "matchPackageNames": ["mysql2"],
            "matchManagers": ["bundler"],
            "sourceUrl": "https://github.com/brianmario/mysql2"
        },
        {
            "matchPackageNames": ["puma"],
            "matchManagers": ["bundler"],
            "sourceUrl": "https://github.com/puma/puma"
        },
        {
            "matchDatasources": ["docker"],
            "matchPackageNames": ["rockylinux"],
            "versioning": "semver"
        },
        {
            "matchDatasources": ["docker"],
            "pinDigests": true,
            "minimumReleaseAgeBehaviour": "timestamp-optional"
        },
        {
            "matchDatasources": ["docker"],
            "matchPackageNames": ["ghcr.io/ausaccessfed/**", "*.dkr.ecr.*.amazonaws.com/**"],
            "pinDigests": false,
            "minimumReleaseAgeBehaviour": "timestamp-required"
        },
        {
            "matchDatasources": ["docker", "ruby-version"],
            "matchPackageNames": ["public.ecr.aws/docker/library/ruby", "ruby"],
            "groupName": "ruby"
        },
        {
            "matchDatasources": ["github-releases"],
            "extractVersion": "^v(?<version>.*)$"
        },
        {
            "matchFileNames": ["Dockerfile"],
            "matchDepTypes": ["yum"],
            "groupName": "yum",
            "addLabels": ["dockerDependencies"]
        },
        {
            "matchFileNames": ["Dockerfile"],
            "matchDepTypes": ["debian"],
            "groupName": "debian",
            "addLabels": ["dockerDependencies"],
            "minimumReleaseAge": "0 days"
        },
        {
            "matchDatasources": ["rubygems", "npm"],
            "matchPackageNames": ["/aws/i"],
            "groupName": "aws"
        },
        {
            "matchDatasources": ["rubygems"],
            "matchPackageNames": ["/rubocop/i"],
            "groupName": "rubocop"
        },
        {
            "groupName": "lint",
            "addLabels": ["devDependencies"],
            "matchPackageNames": ["/eslint/i", "/prettier/i", "globals"]
        },
        {
            "matchFileNames": ["helm/**"],
            "addLabels": ["helm"]
        },
        {
            "matchFileNames": ["Dockerfile"],
            "addLabels": ["dockerDependencies"]
        },
        {
            "matchDepTypes": ["development"],
            "addLabels": ["devDependencies"]
        },
        {
            "matchDepTypes": ["test"],
            "addLabels": ["testDependencies"]
        }
    ]
}
//EOF_DISTRIBUTION

module.exports = common
