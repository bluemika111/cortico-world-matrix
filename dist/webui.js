// src/webui/client.ts
var TEXT = {
  zh: {
    connection: {
      title: "\u8FDE\u63A5\u4E0E\u5F00\u5173",
      desc: "\u670D\u52A1\u5668\u5730\u5740\u4E0E\u8BBF\u95EE\u4EE4\u724C\u6539\u5B8C\u4F1A\u91CD\u542F\u8FDB\u7A0B\uFF1B\u63A8\u9001\u5F00\u5173\u4E0E\u76D1\u542C\u540D\u5355\u7ACB\u5373\u751F\u6548\u3002",
      status: "\u72B6\u6001",
      refresh: "\u5237\u65B0",
      probe: "\u6D4B\u8BD5\u8FDE\u901A\u6027",
      homeserver: "\u670D\u52A1\u5668\u5730\u5740",
      token: "\u8BBF\u95EE\u4EE4\u724C",
      tokenKeep: "\u5DF2\u8BBE\u7F6E\uFF0C\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8",
      syncTimeout: "\u957F\u8F6E\u8BE2\uFF08\u6BEB\u79D2\uFF09",
      saveConnection: "\u4FDD\u5B58\u8FDE\u63A5",
      saved: "\u5DF2\u4FDD\u5B58\uFF0C\u6B63\u5728\u91CD\u542F\u8FDB\u7A0B\u3002",
      login: "\u7528\u8D26\u53F7\u5BC6\u7801\u767B\u5F55",
      loginHint: "\u6BCF\u53F0\u673A\u5668\u5404\u81EA\u767B\u5F55\u4E00\u6B21\uFF0C\u670D\u52A1\u7AEF\u6BCF\u6B21\u90FD\u4F1A\u53D1\u4E00\u4E2A\u72EC\u7ACB\u8BBE\u5907\u3002\u4E0D\u8981\u628A\u540C\u4E00\u4EFD\u4EE4\u724C\u6284\u5230\u4E24\u53F0\u673A\u5668\u4E0A\u2014\u2014\u90A3\u6837\u4E24\u8FB9\u7684\u52A0\u5BC6\u5BC6\u94A5\u4F1A\u4E92\u76F8\u8986\u76D6\uFF0C\u52A0\u5BC6\u6D88\u606F\u5C31\u518D\u4E5F\u6536\u4E0D\u5230\u4E86\u3002",
      loginUser: "\u8D26\u53F7",
      loginPassword: "\u5BC6\u7801",
      loginDevice: "\u8BBE\u5907\u540D",
      loginDevicePlaceholder: "Coopanion@\u4E3B\u673A\u540D",
      loginButton: "\u767B\u5F55\u5E76\u8FDE\u63A5",
      switches: "\u63A8\u9001\u5F00\u5173",
      receiveRooms: "\u623F\u95F4\u6D88\u606F\u63A8\u7ED9 Coo",
      onlyMention: "\u53EA\u5728\u88AB @ \u6216\u88AB\u56DE\u590D\u65F6\u63A8\u9001",
      saveSwitches: "\u4FDD\u5B58\u5F00\u5173",
      roster: "\u76D1\u542C\u540D\u5355",
      rosterHint: "\u623F\u95F4\u53F7\uFF08!xxx:server\uFF09\u6216\u522B\u540D\uFF0C\u9017\u53F7/\u7A7A\u683C/\u6362\u884C\u5206\u9694\u3002\u7559\u7A7A\u8868\u793A\u76D1\u542C\u6240\u6709\u5DF2\u52A0\u5165\u7684\u623F\u95F4\u3002",
      listenRooms: "\u76D1\u542C\u623F\u95F4",
      saveRoster: "\u4FDD\u5B58\u540D\u5355",
      ok: "\u5DF2\u4FDD\u5B58\u3002",
      unknown: "\u2014"
    },
    rooms: {
      title: "\u623F\u95F4",
      desc: "\u5DF2\u52A0\u5165\u7684\u623F\u95F4\u3002\u88AB\u9080\u8BF7\u7684\u623F\u95F4\u8981\u5148\u5728\u5BA2\u6237\u7AEF\u91CC\u63A5\u53D7\uFF0C\u6269\u5C55\u624D\u770B\u5F97\u89C1\u3002",
      refresh: "\u5237\u65B0",
      name: "\u623F\u95F4",
      id: "\u623F\u95F4\u53F7",
      members: "\u4EBA\u6570",
      state: "\u72B6\u6001",
      encrypted: "\u5DF2\u52A0\u5BC6",
      plain: "\u660E\u6587",
      watched: "\u5728\u76D1\u542C",
      unwatched: "\u4E0D\u5728\u540D\u5355",
      alias: "\u522B\u540D",
      empty: "\u8FD8\u6CA1\u6709\u52A0\u5165\u4EFB\u4F55\u623F\u95F4\u3002",
      offline: "\u8FDE\u63A5\u6CA1\u8D77\u6765\uFF0C\u623F\u95F4\u5217\u8868\u53EF\u80FD\u4E0D\u662F\u6700\u65B0\u7684\u3002",
      count: (n) => `\u5171 ${n} \u4E2A\u623F\u95F4`
    },
    encryption: {
      title: "\u7AEF\u5230\u7AEF\u52A0\u5BC6",
      desc: "\u7B56\u7565\u51B3\u5B9A\u54EA\u4E9B\u623F\u95F4\u80FD\u8DDF Coo \u8BF4\u8BDD\uFF1B\u542F\u7528\u72B6\u6001\u8BF4\u660E\u52A0\u5BC6\u5C42\u6B64\u523B\u5230\u5E95\u8D77\u6CA1\u8D77\u6765\u3002\u6539\u7B56\u7565\u4F1A\u91CD\u542F\u8FDB\u7A0B\u3002",
      mode: "\u7B56\u7565",
      strict: "\u5F3A\u5236",
      on: "\u542F\u7528",
      off: "\u5173\u95ED",
      strictHint: "\u53EA\u8FDE\u52A0\u5BC6\u623F\u95F4\uFF1A\u660E\u6587\u623F\u95F4\u7684\u6D88\u606F\u4E0D\u53EB\u9192 Coo\uFF0C\u5F80\u660E\u6587\u623F\u95F4\u53D1\u4E1C\u897F\u76F4\u63A5\u62D2\u7EDD\u3002",
      onHint: "\u52A0\u5BC6\u4E0E\u660E\u6587\u623F\u95F4\u90FD\u80FD\u7528\uFF1B\u52A0\u5BC6\u5C42\u8D77\u4E0D\u6765\u65F6\u9000\u56DE\u660E\u6587\u5E76\u62A5\u51FA\u539F\u56E0\u3002",
      offHint: "\u4E0D\u52A0\u8F7D\u52A0\u5BC6\u5C42\uFF0C\u52A0\u5BC6\u623F\u95F4\u91CC\u7684\u6D88\u606F\u53EA\u663E\u793A\u5360\u4F4D\u3002",
      state: "\u542F\u7528\u72B6\u6001",
      device: "\u8BBE\u5907",
      reload: "\u91CD\u65B0\u52A0\u8F7D\u52A0\u5BC6\u5C42",
      reloaded: "\u5DF2\u8BF7\u6C42\u91CD\u542F\u3002",
      rooms: "\u623F\u95F4",
      encrypted: "\u5DF2\u52A0\u5BC6",
      plain: "\u660E\u6587",
      allowed: "\u53EF\u7528",
      blocked: "\u7B56\u7565\u7981\u6B62",
      empty: "\u8FD8\u6CA1\u6709\u52A0\u5165\u4EFB\u4F55\u623F\u95F4\u3002",
      deps: "\u7AEF\u5230\u7AEF\u52A0\u5BC6\u4F9D\u8D56",
      depsHint: "matrix-bot-sdk \u4E0E\u5B83\u7684\u539F\u751F\u6A21\u5757\u968F\u6269\u5C55\u4E00\u8D77\u63D0\u4F9B\uFF0C\u6B63\u5E38\u60C5\u51B5\u4E0B\u8FD9\u91CC\u663E\u793A\u300C\u5DF2\u542F\u7528\u300D\u3002\u82E5\u663E\u793A\u7F3A\u5931\u6216\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF4\u660E\u5B89\u88C5\u4E0D\u5B8C\u6574\uFF0C\u91CD\u88C5\u6269\u5C55\u5373\u53EF\u3002",
      install: "\u5B89\u88C5\u52A0\u5BC6\u4F9D\u8D56",
      installing: "\u6B63\u5728\u5B89\u88C5\u2026",
      installed: "\u5DF2\u542F\u7528",
      missing: "\u672A\u5B89\u88C5",
      version: "\u7248\u672C",
      native: "\u539F\u751F\u6A21\u5757",
      nativeOk: "\u5728",
      nativeMissing: "\u7F3A\u5931",
      loadable: "\u53EF\u52A0\u8F7D",
      notLoadable: "\u52A0\u8F7D\u5931\u8D25",
      dir: "\u76EE\u5F55",
      restartHint: "\u88C5\u5B8C\u91CD\u542F\u8FDB\u7A0B\u751F\u6548\u3002"
    },
    stickers: {
      title: "\u8868\u60C5\u5305",
      desc: "\u56FE\u5E93\u5C31\u662F\u8868\u60C5\u76EE\u5F55\uFF1A`<\u76EE\u5F55>/<\u5206\u7EC4>/<\u56FE\u7247>`\u3002Coo \u7528 mx_stickers \u6311\u56FE\u3001mx_send \u7684 sticker \u6216 image \u53C2\u6570\u53D1\u51FA\u53BB\uFF1Bimage \u53EA\u8BA4\u56FE\u5E93\u91CC\u7684\u56FE\uFF0C\u4E0D\u8BFB\u5E93\u5916\u7684\u6587\u4EF6\u3002",
      dir: "\u76EE\u5F55",
      builtinDir: "\u968F\u5305",
      filter: "\u6309\u540D\u5B57\u6216\u5206\u7EC4\u7B5B\u9009",
      rescan: "\u91CD\u65B0\u626B\u63CF",
      name: "\u540D\u5B57",
      pack: "\u5206\u7EC4",
      size: "\u5927\u5C0F",
      empty: "\u56FE\u5E93\u662F\u7A7A\u7684\uFF1A\u628A\u56FE\u7247\u653E\u8FDB\u76EE\u5F55\u540E\u70B9\u300C\u91CD\u65B0\u626B\u63CF\u300D\u3002",
      noMatch: "\u6CA1\u6709\u5339\u914D\u7684\u8868\u60C5\u3002",
      disabled: "\u529F\u80FD\u5173\u7740\uFF0C\u53BB\u914D\u7F6E\u7EC4\u6253\u5F00\u300C\u8868\u60C5\u5305\u300D\u3002",
      count: (n) => `\u5171 ${n} \u5F20`
    },
    proactive: {
      title: "\u4E3B\u52A8\u8BF4\u8BDD",
      desc: "\u72B6\u6001\u673A\u53EA\u51B3\u5B9A\u300C\u4EC0\u4E48\u65F6\u5019\u53EF\u4EE5\u5F00\u53E3\u300D\uFF1B\u8BF4\u4E0D\u8BF4\u3001\u8BF4\u4EC0\u4E48\u7531 Coo \u51B3\u5B9A\u3002\u4E0A\u9650\u4E0E\u8282\u594F\u5728\u914D\u7F6E\u7EC4\u91CC\u3002",
      fire: "\u7ACB\u5373\u53D1\u8D77\u4E00\u6B21",
      fired: "\u5DF2\u628A\u5F00\u53E3\u673A\u4F1A\u9012\u8FC7\u53BB\u3002",
      state: "\u72B6\u6001",
      today: "\u4ECA\u5929",
      reason: "\u4E0A\u6B21\u5224\u65AD",
      candidates: "\u5B89\u9759\u591F\u4E45\u7684\u623F\u95F4",
      none: "\u8FD8\u6CA1\u6709\u53EF\u5F00\u53E3\u7684\u623F\u95F4\u3002",
      off: "\u4E3B\u52A8\u8BF4\u8BDD\u5173\u7740\u3002",
      minutes: (n) => `${n} \u5206\u949F\u524D`
    },
    voice: {
      title: "\u8BED\u97F3",
      desc: "\u8BC6\u522B\u4E0E\u5408\u6210\u7684\u63A5\u5165\u53C2\u6570\u5728\u914D\u7F6E\u7EC4\u91CC\uFF1B\u8FD9\u91CC\u53EA\u62A5\u544A\u8FD9\u53F0\u673A\u5668\u4E0A\u771F\u6B63\u80FD\u7528\u7684\u4E1C\u897F\u3002",
      probe: "\u68C0\u6D4B",
      ffmpeg: "ffmpeg",
      asr: "\u8BC6\u522B",
      tts: "\u5408\u6210",
      missing: "\u6CA1\u627E\u5230"
    }
  },
  en: {
    connection: {
      title: "Connection and switches",
      desc: "Changing the homeserver or token restarts the process; the delivery switch and watch list apply at once.",
      status: "Status",
      refresh: "Refresh",
      probe: "Test connectivity",
      homeserver: "Homeserver",
      token: "Access token",
      tokenKeep: "set; leave empty to keep it",
      syncTimeout: "Sync timeout (ms)",
      saveConnection: "Save connection",
      saved: "Saved; the process is restarting.",
      login: "Log in with a password",
      loginHint: "Log in once per machine: the server issues a separate device each time. Never copy one token onto two machines \u2014 their encryption keys would overwrite each other and encrypted messages would stop arriving.",
      loginUser: "Account",
      loginPassword: "Password",
      loginDevice: "Device name",
      loginDevicePlaceholder: "Coopanion@host",
      loginButton: "Log in and connect",
      switches: "Delivery",
      receiveRooms: "Room messages wake Coo",
      onlyMention: "Only mentions and replies wake Coo",
      saveSwitches: "Save switches",
      roster: "Watch list",
      rosterHint: "Room ids (!opaque:server) or aliases, separated by commas, spaces or newlines. Empty watches every joined room.",
      listenRooms: "Rooms",
      saveRoster: "Save list",
      ok: "Saved.",
      unknown: "\u2014"
    },
    rooms: {
      title: "Rooms",
      desc: "Joined rooms. An invite has to be accepted in a client before the extension can see the room.",
      refresh: "Refresh",
      name: "Room",
      id: "Room id",
      members: "Members",
      state: "State",
      encrypted: "encrypted",
      plain: "plaintext",
      watched: "watched",
      unwatched: "not watched",
      alias: "Alias",
      empty: "No room has been joined yet.",
      offline: "The connection is down; this list may be stale.",
      count: (n) => `${n} rooms`
    },
    encryption: {
      title: "End-to-end encryption",
      desc: "The policy decides which rooms the model may talk in; the state says whether the crypto layer actually came up. Changing the policy restarts the process.",
      mode: "Policy",
      strict: "Strict",
      on: "On",
      off: "Off",
      strictHint: "Encrypted rooms only: plaintext rooms never wake the model, and sending there is refused.",
      onHint: "Both kinds work; a failed crypto start falls back to plaintext and shows the reason.",
      offHint: "Never load the crypto layer; encrypted rooms show a placeholder.",
      state: "State",
      device: "Device",
      reload: "Reload the crypto layer",
      reloaded: "Restart requested.",
      rooms: "Rooms",
      encrypted: "encrypted",
      plain: "plaintext",
      allowed: "allowed",
      blocked: "blocked by policy",
      empty: "No room has been joined yet.",
      deps: "Encryption dependency",
      depsHint: 'matrix-bot-sdk and its native module ship with the extension, so this normally reads "enabled". If it reads missing or failed to load, the install is incomplete \u2014 reinstall the extension.',
      install: "Install the dependency",
      installing: "Installing\u2026",
      installed: "enabled",
      missing: "not installed",
      version: "Version",
      native: "Native module",
      nativeOk: "present",
      nativeMissing: "missing",
      loadable: "Loadable",
      notLoadable: "fails to load",
      dir: "Directory",
      restartHint: "Restart the process afterwards."
    },
    stickers: {
      title: "Stickers",
      desc: "The library is a directory: `<dir>/<pack>/<image>`. The model picks with mx_stickers and sends with mx_send sticker or image; image reads the library only, never files outside it.",
      dir: "Directory",
      builtinDir: "Bundled",
      filter: "Filter by name or pack",
      rescan: "Rescan",
      name: "Name",
      pack: "Pack",
      size: "Size",
      empty: "The library is empty. Put images in the directory, then rescan.",
      noMatch: "No matching sticker.",
      disabled: "Switched off; enable Stickers in the config group.",
      count: (n) => `${n} images`
    },
    proactive: {
      title: "Proactive chat",
      desc: "The state machine only decides when an opening is allowed. Whether to speak is the model call. Caps and pacing live in the config group.",
      fire: "Offer one now",
      fired: "The opening was handed over.",
      state: "State",
      today: "Today",
      reason: "Last decision",
      candidates: "Quiet long enough",
      none: "No room is quiet long enough yet.",
      off: "Proactive chat is off.",
      minutes: (n) => `${n} min ago`
    },
    voice: {
      title: "Voice",
      desc: "ASR and TTS settings live in the config group; this page reports what actually works on this machine.",
      probe: "Probe",
      ffmpeg: "ffmpeg",
      asr: "ASR",
      tts: "TTS",
      missing: "not found"
    }
  }
};
function text(language) {
  return language === "en" ? TEXT.en : TEXT.zh;
}
async function guarded(message, run, onDone) {
  message.classList.remove("bad");
  try {
    const value = await run();
    message.textContent = onDone(value);
  } catch (error) {
    message.classList.add("bad");
    message.textContent = String(error);
  }
}
var connectionPanel = {
  mount: async (ctx) => {
    const S = text(ctx.language).connection;
    const { ui, root } = ctx;
    const sheet = ui.sheet({ title: S.title, desc: S.desc });
    const status = ui.msgline(S.status);
    const refresh = ui.button(S.refresh);
    const probe = ui.button(S.probe);
    const bar = ui.rowbar();
    bar.append(refresh, probe, status);
    const probeLog = ui.log({ maxHeight: "170px", empty: "" });
    probeLog.el.style.display = "none";
    const homeserver = ui.input({ placeholder: "https://im.example.org" });
    const token = ui.input({ type: "password", placeholder: "access token" });
    const syncTimeout = ui.input({ type: "number", placeholder: "30000" });
    const saveConnection = ui.button(S.saveConnection, { variant: "primary" });
    const serverRow = ui.rowbar();
    serverRow.append(ui.field(S.homeserver, homeserver));
    const tokenRow = ui.rowbar();
    tokenRow.append(ui.field(S.token, token), ui.field(S.syncTimeout, syncTimeout), saveConnection);
    const loginUser = ui.input({ placeholder: "@you:example.org" });
    const loginPassword = ui.input({ type: "password", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" });
    const loginDevice = ui.input({ placeholder: S.loginDevicePlaceholder });
    const loginButton = ui.button(S.loginButton, { variant: "primary" });
    const loginRow = ui.rowbar();
    loginRow.append(
      ui.field(S.loginUser, loginUser),
      ui.field(S.loginPassword, loginPassword),
      ui.field(S.loginDevice, loginDevice),
      loginButton
    );
    const loginSection = ui.section(S.login, S.loginHint);
    loginSection.append(loginRow);
    const receiveRooms = ui.checkbox(S.receiveRooms, { checked: true });
    const onlyMention = ui.checkbox(S.onlyMention, { checked: false });
    const saveSwitches = ui.button(S.saveSwitches, { variant: "primary" });
    const switchRow = ui.rowbar();
    switchRow.append(saveSwitches);
    const listenRooms = ui.textarea({ rows: 3, placeholder: S.rosterHint });
    const saveRoster = ui.button(S.saveRoster, { variant: "primary" });
    const rosterRow = ui.rowbar();
    rosterRow.append(saveRoster);
    const switchesSection = ui.section(S.switches);
    switchesSection.append(receiveRooms.el, onlyMention.el, switchRow);
    const rosterSection = ui.section(S.roster, S.rosterHint);
    rosterSection.append(ui.field(S.listenRooms, listenRooms), rosterRow);
    sheet.body.append(bar, probeLog.el, serverRow, tokenRow, loginSection, switchesSection, rosterSection);
    root.append(sheet.el);
    const load = async () => {
      await guarded(status, () => ctx.invoke("status", []), (state) => {
        homeserver.value = state.homeserver;
        syncTimeout.value = String(state.syncTimeoutMs);
        token.value = "";
        token.placeholder = state.tokenSet ? S.tokenKeep : "access token";
        loginUser.value = state.loginUser ?? "";
        loginDevice.value = state.loginDeviceName ?? "";
        receiveRooms.setChecked(state.receiveRooms);
        onlyMention.setChecked(state.onlyMentionInRoom);
        listenRooms.value = state.listenRooms;
        const account = state.userId ? `${state.displayName || "\u672A\u77E5\u540D"}(${state.userId})` : S.unknown;
        return `${state.state} \xB7 ${state.detail} \xB7 ${account}${state.lastError ? ` \xB7 ${state.lastError}` : ""}`;
      });
    };
    refresh.addEventListener("click", () => void load(), { signal: ctx.signal });
    loginButton.addEventListener(
      "click",
      () => void guarded(
        status,
        () => ctx.invoke("login", [
          {
            homeserver: homeserver.value,
            user: loginUser.value,
            password: loginPassword.value,
            deviceName: loginDevice.value
          }
        ]),
        (result) => {
          if (!result.ok) throw new Error(result.note);
          loginPassword.value = "";
          return result.note;
        }
      ),
      { signal: ctx.signal }
    );
    probe.addEventListener(
      "click",
      () => void (async () => {
        probeLog.clear();
        probeLog.el.style.display = "";
        try {
          const result = await ctx.invoke("probe", []);
          probeLog.append(result.target, result.ok ? "plain" : "bad");
          probeLog.append(result.detail, result.ok ? "plain" : "bad");
          for (const hint of result.hints) probeLog.append(`\xB7 ${hint}`);
        } catch (error) {
          probeLog.append(String(error), "bad");
        }
      })(),
      { signal: ctx.signal }
    );
    saveConnection.addEventListener(
      "click",
      () => void guarded(
        status,
        () => ctx.invoke("save", [
          {
            homeserver: homeserver.value,
            accessToken: token.value,
            syncTimeoutMs: Number(syncTimeout.value) || 0
          }
        ]),
        () => S.saved
      ),
      { signal: ctx.signal }
    );
    saveSwitches.addEventListener(
      "click",
      () => void guarded(
        status,
        () => ctx.invoke("switches", [
          { receiveRooms: receiveRooms.input.checked, onlyMentionInRoom: onlyMention.input.checked }
        ]),
        () => S.ok
      ),
      { signal: ctx.signal }
    );
    saveRoster.addEventListener(
      "click",
      () => void guarded(
        status,
        () => ctx.invoke("roster", [{ listenRooms: listenRooms.value }]),
        (result) => result.note
      ),
      { signal: ctx.signal }
    );
    await load();
  }
};
var roomsPanel = {
  mount: async (ctx) => {
    const S = text(ctx.language).rooms;
    const { ui, root } = ctx;
    const sheet = ui.sheet({ title: S.title, desc: S.desc });
    const message = ui.msgline("\u2026");
    const refresh = ui.button(S.refresh, { variant: "primary" });
    const bar = ui.rowbar();
    bar.append(refresh, message);
    const table = ui.table({ head: [S.name, S.id, S.members, S.state], maxHeight: "calc(100vh - 320px)" });
    sheet.body.append(bar, table.el);
    root.append(sheet.el);
    const load = async () => {
      const result = await ctx.invoke("list", []);
      table.clear(result.rooms.length === 0 ? S.empty : void 0);
      for (const room of result.rooms) {
        const state = [room.encrypted ? S.encrypted : S.plain, room.watched ? S.watched : S.unwatched];
        table.addRow([
          { text: room.alias ? `${room.name}
${room.alias}` : room.name, cls: "txt" },
          { text: room.roomId, cls: "mono" },
          room.members === null ? "\u2014" : String(room.members),
          state.join(" \xB7 ")
        ]);
      }
      const offline = result.rooms.some((room) => !room.reachable);
      message.classList.toggle("bad", offline);
      message.textContent = result.rooms.length === 0 ? S.empty : S.count(result.rooms.length);
      if (offline) message.textContent = `${message.textContent} \xB7 ${S.offline}`;
    };
    refresh.addEventListener("click", () => void load(), { signal: ctx.signal });
    ctx.interval(() => void load(), 5e3);
    await load();
  }
};
var encryptionPanel = {
  mount: async (ctx) => {
    const S = text(ctx.language).encryption;
    const { ui, root } = ctx;
    const sheet = ui.sheet({ title: S.title, desc: S.desc });
    const message = ui.msgline("\u2026");
    const reload = ui.button(S.reload);
    const bar = ui.rowbar();
    bar.append(reload, message);
    const mode = ui.segmented(
      [
        { value: "strict", label: S.strict },
        { value: "on", label: S.on },
        { value: "off", label: S.off }
      ],
      {
        value: "on",
        size: "sm",
        onSelect: (value) => {
          void guarded(
            message,
            () => ctx.invoke("mode", [{ mode: value }]),
            (result) => result.note
          );
        }
      }
    );
    const hint = ui.msgline("");
    const stateEl = ui.kv([]);
    const table = ui.table({ head: [S.rooms, "", ""], maxHeight: "calc(100vh - 380px)" });
    const depsSection = ui.section(S.deps, S.depsHint);
    let depsState = ui.kv([]);
    const depsMessage = ui.msgline("");
    const depsBar = ui.rowbar();
    depsBar.append(depsMessage);
    depsSection.append(depsState, depsBar);
    sheet.body.append(bar, ui.field(S.mode, mode.el), hint, stateEl, table.el, depsSection);
    root.append(sheet.el);
    const hints = { strict: S.strictHint, on: S.onHint, off: S.offHint };
    const loadDeps = async () => {
      const deps = await ctx.invoke("deps", []);
      const next = ui.kv([
        { k: S.state, v: deps.loadable ? S.installed : deps.installed ? S.notLoadable : S.missing },
        { k: S.version, v: deps.version || "\u2014" },
        { k: S.native, v: deps.nativeInstalled ? S.nativeOk : S.nativeMissing },
        { k: S.dir, v: deps.packageDir }
      ]);
      depsState.replaceWith(next);
      depsState = next;
      depsMessage.classList.toggle("bad", !deps.loadable);
      depsMessage.textContent = deps.loadable ? "" : deps.error || S.missing;
      return deps;
    };
    const load = async () => {
      const status = await ctx.invoke("status", []);
      mode.setValue(status.mode);
      hint.textContent = hints[status.mode] ?? "";
      const next = ui.kv([
        { k: S.state, v: status.label },
        { k: S.device, v: status.device || "\u2014" }
      ]);
      stateEl.replaceWith(next);
      message.textContent = status.state === "ready" ? "" : status.error || status.label;
      message.classList.toggle("bad", status.state !== "ready");
      table.clear(status.rooms.length === 0 ? S.empty : void 0);
      for (const room of status.rooms) {
        table.addRow([
          room.name,
          { text: room.roomId, cls: "mono" },
          `${room.encrypted ? S.encrypted : S.plain} \xB7 ${room.allowed ? S.allowed : S.blocked}`
        ]);
      }
    };
    reload.addEventListener(
      "click",
      () => void guarded(message, () => ctx.invoke("reload", []), () => S.reloaded),
      { signal: ctx.signal }
    );
    await load();
    await loadDeps();
  }
};
var stickersPanel = {
  mount: async (ctx) => {
    const S = text(ctx.language).stickers;
    const { ui, root } = ctx;
    const sheet = ui.sheet({ title: S.title, desc: S.desc });
    const message = ui.msgline(S.empty);
    const rescan = ui.button(S.rescan, { variant: "primary" });
    const filter = ui.input({ placeholder: S.filter });
    const bar = ui.rowbar();
    bar.append(rescan, filter, message);
    const table = ui.table({ head: [S.name, S.pack, S.size], maxHeight: "calc(100vh - 320px)" });
    sheet.body.append(bar, table.el);
    root.append(sheet.el);
    let data = null;
    const render = () => {
      if (!data) return;
      const needle = filter.value.trim().toLowerCase();
      const visible = data.entries.filter(
        (entry) => !needle || entry.name.toLowerCase().includes(needle) || entry.pack.toLowerCase().includes(needle)
      );
      table.clear(visible.length === 0 ? data.entries.length === 0 ? S.empty : S.noMatch : void 0);
      for (const entry of visible) {
        table.addRow([entry.name, entry.pack, `${Math.round(entry.bytes / 1024)} KB`]);
      }
      message.textContent = data.enabled ? `${S.count(data.entries.length)} \xB7 ${S.dir}: ${data.dir}${data.builtinDir ? ` \xB7 ${S.builtinDir}: ${data.builtinDir}` : ""}` : S.disabled;
      message.classList.toggle("bad", !data.enabled);
    };
    const load = async () => {
      data = await ctx.invoke("list", []);
      render();
    };
    rescan.addEventListener(
      "click",
      () => void (async () => {
        message.textContent = "\u2026";
        try {
          await ctx.invoke("rescan", []);
          await load();
        } catch (error) {
          message.classList.add("bad");
          message.textContent = String(error);
        }
      })(),
      { signal: ctx.signal }
    );
    filter.addEventListener("input", render, { signal: ctx.signal });
    await load();
  }
};
var proactivePanel = {
  mount: async (ctx) => {
    const S = text(ctx.language).proactive;
    const { ui, root } = ctx;
    const sheet = ui.sheet({ title: S.title, desc: S.desc });
    const message = ui.msgline("\u2026");
    const fire = ui.button(S.fire, { variant: "primary" });
    const bar = ui.rowbar();
    bar.append(fire, message);
    const table = ui.table({ head: [S.candidates, "", ""], maxHeight: "calc(100vh - 320px)" });
    let stateEl = ui.kv([]);
    sheet.body.append(bar, stateEl, table.el);
    root.append(sheet.el);
    const renderState = (status) => {
      const next = ui.kv([
        { k: S.state, v: status.enabled ? S.today : S.off },
        { k: S.today, v: `${status.countToday} / ${status.maxPerDay}` },
        { k: S.reason, v: status.reason }
      ]);
      stateEl.replaceWith(next);
      stateEl = next;
    };
    const load = async () => {
      const status = await ctx.invoke("status", []);
      renderState(status);
      message.textContent = status.enabled ? status.reason : S.off;
      message.classList.toggle("bad", !status.enabled);
      table.clear(status.candidates.length === 0 ? S.none : void 0);
      for (const candidate of status.candidates) {
        table.addRow([candidate.name, candidate.roomId, S.minutes(candidate.quietMinutes)]);
      }
    };
    fire.addEventListener(
      "click",
      () => void guarded(
        message,
        () => ctx.invoke("fire", []),
        (result) => result.ok ? S.fired : result.note
      ).then(load),
      { signal: ctx.signal }
    );
    await load();
  }
};
var voicePanel = {
  mount: async (ctx) => {
    const S = text(ctx.language).voice;
    const { ui, root } = ctx;
    const sheet = ui.sheet({ title: S.title, desc: S.desc });
    const message = ui.msgline("\u2026");
    const probe = ui.button(S.probe, { variant: "primary" });
    const bar = ui.rowbar();
    bar.append(probe, message);
    const table = ui.table({ head: ["", ""], maxHeight: "220px" });
    sheet.body.append(bar, table.el);
    root.append(sheet.el);
    const load = async () => {
      const result = await ctx.invoke("probe", []);
      table.clear();
      table.addRow([S.ffmpeg, result.ffmpeg ?? `${S.missing}: ${result.ffmpegDetail}`]);
      table.addRow([S.asr, result.asr]);
      table.addRow([S.tts, result.tts]);
      message.textContent = "";
    };
    probe.addEventListener("click", () => void load(), { signal: ctx.signal });
    await load();
  }
};
var client_default = {
  panels: {
    connection: connectionPanel,
    rooms: roomsPanel,
    encryption: encryptionPanel,
    stickers: stickersPanel,
    proactive: proactivePanel,
    voice: voicePanel
  }
};
export {
  client_default as default
};
