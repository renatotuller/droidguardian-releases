# DroidGuardian — installer and site

**Language:** [English](README.md) | [Português (Brasil)](README.pt-BR.md)

Site: https://renatotuller.github.io/droidguardian-releases/

DroidGuardian inspects Android phones and monitors your Windows computer.

**Android:** DroidGuardian inspects the phone from the computer over a USB cable and points to risk indications in apps, permissions, and settings. These indications include data exposure, tracking of device use, and weakening of Android's protection. Companion, on the phone, is optional.

**Windows:** When you turn on monitoring, DroidGuardian records program installations, updates, and uninstallations, as well as changes to the Windows Registry. It also creates encrypted backups of the Windows Registry. In the installed version, a service keeps monitoring running even when the application is closed.

An indication deserves review and does not prove that the phone or the computer was compromised. The analysis is read-only, does not use root, and stays on this computer. DroidGuardian does not replace antivirus software. Unavailable data does not mean the phone or the computer is safe.

> This repository contains **only the Windows installer** and usage notes.
> It does **not** include the program source code.

| | |
|---|---|
| **Computer program** | DroidGuardian for Windows |
| **Phone app** | Companion, optional |
| **Analysis** | USB cable, Developer mode, and USB debugging |
| **Companion** | Android 8 or later |
| **Languages** | Português, English, Español, Français, 中文 |
| **Price** | Free for personal use |

## Download

Download the latest installer from **[Releases](https://github.com/renatotuller/droidguardian-releases/releases/latest)**.

Current version: **0.4.21**.

## Installation

1. Download `DroidGuardian-0.4.21-setup.exe`.
2. Open the file. When the installer asks, set and confirm an uninstall password of 8 to 128 characters. Then finish the installation. The installer creates shortcuts and registers the uninstall entry.
3. On the phone, turn on Developer mode and USB debugging, then connect the cable. Authorize this computer when the phone asks.
4. On the Connect phone screen, refresh the list and select the authorized device.
5. Companion is optional. Install, update, or remove it only from the Connect phone screen, with confirmation.

## Screens

The site screenshots show the Windows program and the Android Companion. Network name and IP addresses are hidden.

## What the program does

- Lists apps, permissions, install source, and sensitive settings.
- Inspects APKs on the computer and compares hashes with a local indicator list.
- Shows processes, memory, and connections while the phone is authorized on the cable.
- On the Network page, compares Wi-Fi on the computer with Wi-Fi on the phone. Unavailable data does not confirm that the networks are the same or that the device is safe.
- Exports HTML and PDF reports. Analysis data stays on this computer.
- Exchanges files directly with other devices that use DroidGuardian on the same Wi-Fi network, with no server, cloud, or intermediary. The copy travels encrypted end to end, after pairing and acceptance of the batch.
- On the Windows page, you can turn on Monitor programs and Monitor the Windows Registry separately. DroidGuardian records when programs are installed, updated, or uninstalled and when the Windows Registry changes. Both options are turned off by default and are turned on only after you confirm. During monitoring, DroidGuardian only reads this information. In the installed version, the DroidGuardian Monitor service continues monitoring when the application is closed. You can also turn on Start with Windows, which opens DroidGuardian in the notification area when you sign in to Windows.
- During monitoring, the DroidGuardian Monitor service reads the accessible Registry areas of the computer and of the Windows account associated with the service. These areas may contain confidential data. An unavailable area was not read. This does not mean the computer is safe. A change does not confirm a threat. DroidGuardian points to indications and does not replace an antivirus.
- Daily backup of the Windows Registry is turned on by default and creates one backup per day while Monitor the Windows Registry is turned on. You can turn off Daily backup or create a manual backup. In the installed version, you must enter the uninstall password to turn off Daily backup. DroidGuardian saves the history and backups in encrypted form and keeps them only on this computer. Backups contain only the accessible areas of the Windows Registry. In the installed version, once the account is associated, the service stores this data, and only the associated account can access it through the application. Backups stored by the service cannot be opened on another computer. You can verify the integrity of backups and compare them. After you confirm, you can also export a Windows Registry key from a backup to a .reg file. The exported file is not encrypted and may contain confidential data. Importing this file changes the Windows Registry and may damage Windows. DroidGuardian does not restore Windows automatically.
- To uninstall DroidGuardian, you must enter an uninstall password of 8 to 128 characters, which you set during installation. If you update from an earlier version that does not yet have this password, the installer will also ask you to set one. Subsequent updates keep the same password. Keep the password in a safe place. A forgotten uninstall password cannot be recovered.

- The installed Windows version of DroidGuardian includes the DroidGuardian Monitor service, visible in Windows Services. It starts with Windows using the Local System account and runs the monitoring you have turned on, even when the application is closed and before sign-in. During monitoring, the service reads the computer's Registry and the associated account's Registry, without reading the SAM and SECURITY areas or other users' Registry. A backup as administrator may include these areas and other users' Registry. You must enter the uninstall password to disable the service or turn off monitoring, to update DroidGuardian manually, and to uninstall DroidGuardian.
- All Windows Registry backups that are 15 days old or older, including manual backups and backups created as administrator, are deleted automatically. Up to 7 daily backups, 3 manual backups, and 2 backups created as administrator are kept. Automatic cleanup does not delete exported files.
- In the installed version for Windows, the DroidGuardian Monitor service checks the public repository for new versions and installs only newer, signed versions in the background. By default, automatic updates are enabled and take place without notices. Automatic updates are downloaded and installed without asking for a password. You can disable automatic updates or turn on notices in Settings. Among the automatic update options in Settings, the uninstall password is required only to disable automatic updates. Installation waits for ongoing operations to finish and for the application window to close. If installation fails, the previous version is restored. Companion still requires confirmation to be installed or updated.
- DroidGuardian itself compresses Windows Registry backups into 7z format with high compression and then encrypts them, without needing another program. Old backups remain available and are converted gradually, keeping their original dates. Conversion does not reset the 15-day period for automatic deletion.

## Why USB debugging is required

Android does not let an ordinary computer read, over the cable, the list of apps, permissions, processes, and settings on the phone. That reading uses USB debugging, which sits in Developer options. Developer mode therefore needs to be turned on. The phone asks you to authorize this computer. The program does not use root. After the analysis, USB debugging can be turned off. File transfer uses the Wi-Fi network and does not depend on that mode.

## File transfer between devices, encrypted end to end

Files leave one device and arrive on the other on the same network, without passing through a cloud, a server, or another intermediary. The first time, both screens show the same code, which you compare and which does not travel over the network. After pairing, the content stays encrypted only between those devices. Without pairing, nothing is saved. In ordinary use, the receiver accepts each send. A time window or password turned on by the receiver can waive that acceptance; outside those rules, the file is saved only after acceptance. Installers and programs always ask before the file is saved.

## What the program does not do

- It does not use root, exploits, or bootloader unlock.
- It does not capture messages, the screen, or typed text. The phone analysis does not capture credentials. If you turn on Windows Registry monitoring, the saved data and backups may contain credentials already stored in the Windows Registry.
- It does not install or remove apps without your confirmation, with one exception: automatic updates of DroidGuardian itself for Windows. This feature is enabled by default in the installed version and installs new signed versions in the background, without asking for confirmation or a password. Among the automatic update options in Settings, the uninstall password is required only to disable automatic updates.
- It does not send the analysis contents to an external service.
- It does not treat unavailable data as safe.
- It does not replace antivirus software and does not remove apps on its own.

## Use and responsibility

- Free installer for personal use on devices you own or that you are authorized to inspect.
- The software is provided as is, without warranties.
- An indication deserves review. It is not proof of compromise.

Contact: [renatotuller@gmail.com](mailto:renatotuller@gmail.com)  
Site: [www.renatotuller.com.br](https://www.renatotuller.com.br)
