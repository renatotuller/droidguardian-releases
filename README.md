# DroidGuardian — installer and site

**Language:** [English](README.md) | [Português (Brasil)](README.pt-BR.md)

Site: https://renatotuller.github.io/droidguardian-releases/

DroidGuardian inspects an Android phone from the computer over a USB cable and points to risk indications in apps, permissions, and settings. Here, risk means that an app or a system setting exposes data, tracks how the phone is used, or weakens Android's protection. An indication deserves review and does not prove that the phone was compromised. Companion, on the phone, is optional. The analysis is read-only, stays on this computer, does not use root, and does not replace antivirus software. Unavailable data does not mean the phone is safe.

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

Current version: **0.4.19**.

## Installation

1. Download `DroidGuardian-0.4.19-setup.exe`.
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
- On the Windows page, you can turn on Monitor programs and Monitor the Windows Registry separately. DroidGuardian records when programs are installed, updated, or uninstalled and when the Windows Registry changes. Both options are turned off by default and are turned on only after you confirm. During monitoring, DroidGuardian only reads this information. Monitoring works while DroidGuardian is open or in the notification area. You can also turn on Start with Windows, which opens DroidGuardian in the notification area when you sign in to Windows.
- DroidGuardian reads all accessible areas of the Windows Registry, including those of other users whose profiles are loaded. These areas may contain confidential data. An unavailable area was not included in the read. This does not mean the computer is safe. A change does not confirm a threat. DroidGuardian points to indications and does not replace an antivirus.
- Daily backup of the Windows Registry is turned on by default and creates one backup per day while Monitor the Windows Registry is turned on. You can turn off Daily backup or create a manual backup. DroidGuardian saves the history and backups in encrypted form and keeps them only on this computer. Backups contain only the accessible areas of the Windows Registry. They depend on the Windows account used to create them and may not open in another account or on another computer. You can verify the integrity of backups and compare them. After you confirm, you can also export a Windows Registry key from a backup to a .reg file. The exported file is not encrypted and may contain confidential data. Importing this file changes the Windows Registry and may damage Windows. DroidGuardian does not restore Windows automatically.
- To uninstall DroidGuardian, you must enter an uninstall password of 8 to 128 characters, which you set during installation. If you update from an earlier version that does not yet have this password, the installer will also ask you to set one. Subsequent updates keep the same password. Keep the password in a safe place. A forgotten uninstall password cannot be recovered.

## Why USB debugging is required

Android does not let an ordinary computer read, over the cable, the list of apps, permissions, processes, and settings on the phone. That reading uses USB debugging, which sits in Developer options. Developer mode therefore needs to be turned on. The phone asks you to authorize this computer. The program does not use root. After the analysis, USB debugging can be turned off. File transfer uses the Wi-Fi network and does not depend on that mode.

## File transfer between devices, encrypted end to end

Files leave one device and arrive on the other on the same network, without passing through a cloud, a server, or another intermediary. The first time, both screens show the same code, which you compare and which does not travel over the network. After pairing, the content stays encrypted only between those devices. Without pairing, nothing is saved. In ordinary use, the receiver accepts each send. A time window or password turned on by the receiver can waive that acceptance; outside those rules, the file is saved only after acceptance. Installers and programs always ask before the file is saved.

## What the program does not do

- It does not use root, exploits, or bootloader unlock.
- It does not capture messages, the screen, or typed text. The phone analysis does not capture credentials. If you turn on Windows Registry monitoring, the saved data and backups may contain credentials already stored in the Windows Registry.
- It does not install or remove apps without your confirmation.
- It does not send the analysis contents to an external service.
- It does not treat unavailable data as safe.
- It does not replace antivirus software and does not remove apps on its own.

## Use and responsibility

- Free installer for personal use on devices you own or that you are authorized to inspect.
- The software is provided as is, without warranties.
- An indication deserves review. It is not proof of compromise.

Contact: [renatotuller@gmail.com](mailto:renatotuller@gmail.com)  
Site: [www.renatotuller.com.br](https://www.renatotuller.com.br)
