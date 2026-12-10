; Per-user installer: no administrator rights needed. makensis runs with build/win as the working folder.
Unicode true
!include "MUI2.nsh"
!cd "${__FILEDIR__}\..\build\win"

Name "Crowflight"
OutFile "..\..\release\Crowflight-${VERSION}-windows-x64-setup.exe"
InstallDir "$LOCALAPPDATA\Programs\Crowflight"
InstallDirRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Crowflight" "InstallLocation"
RequestExecutionLevel user
SetCompressor /SOLID lzma
!define UNINSTALL "Software\Microsoft\Windows\CurrentVersion\Uninstall\Crowflight"

!define MUI_ICON "Crowflight\crowflight.ico"
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\crowflight.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "Turkish"

Section
  ; a silent update starts while the app is still closing: wait until its file is free
  StrCpy $0 0
  wait:
    Delete "$INSTDIR\crowflight.exe"
    Delete "$INSTDIR\iperf3.exe"
    IfFileExists "$INSTDIR\crowflight.exe" busy
    IfFileExists "$INSTDIR\iperf3.exe" busy free
  busy:
    Sleep 500
    IntOp $0 $0 + 1
    IntCmp $0 60 0 wait
    Abort
  free:
  SetOutPath "$INSTDIR"
  File /r "Crowflight\*"
  WriteUninstaller "$INSTDIR\uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Crowflight.lnk" "$INSTDIR\crowflight.exe"
  WriteRegStr HKCU "${UNINSTALL}" "DisplayName" "Crowflight"
  WriteRegStr HKCU "${UNINSTALL}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTALL}" "Publisher" "badnite.tech"
  WriteRegStr HKCU "${UNINSTALL}" "DisplayIcon" "$INSTDIR\crowflight.ico"
  WriteRegStr HKCU "${UNINSTALL}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTALL}" "UninstallString" '"$INSTDIR\uninstall.exe"'
SectionEnd

Section "Uninstall"
  ; Only files we installed, never the whole folder.
  Delete "$INSTDIR\crowflight.exe"
  Delete "$INSTDIR\iperf3.exe"
  Delete "$INSTDIR\cygwin1.dll"
  Delete "$INSTDIR\crowflight.ico"
  Delete "$INSTDIR\LICENSE"
  Delete "$INSTDIR\THIRD-PARTY.md"
  Delete "$INSTDIR\README.md"
  Delete "$INSTDIR\README.tr.md"
  Delete "$INSTDIR\licenses\*.txt"
  RMDir "$INSTDIR\licenses"
  Delete "$INSTDIR\uninstall.exe"
  RMDir "$INSTDIR"
  Delete "$SMPROGRAMS\Crowflight.lnk"
  DeleteRegKey HKCU "${UNINSTALL}"
SectionEnd
