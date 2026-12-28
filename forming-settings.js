/* ============================================================
   FORMING — SETTINGS

   The only file to change when tuning this page.

   - Change a number after the colon. Keep the comma at the
     end of the line.
   - true / false: write one or the other, no quotes.
   - Words: change the text between the quote marks only.

   Each number has a range. A value outside it is pulled to
   the nearest end. A value the page can’t read falls back to
   the original. If the whole file can’t be read (a missing
   comma or quote mark), the page uses every original value,
   and the tuning panel says so.

   To tune by eye, in the dark: open forming.html?tune
   Press T to show or hide the tuning panel. Its “Copy
   settings” button copies a complete new version of this
   file, ready to paste over everything here.
   ============================================================ */

window.FORMING_SETTINGS = {

  /* ---- FORM ---- */

  // Population · 6 – 48 · original 20
  // How many candidate forms are kept and bred each generation.
  // More = a wider search, a little more work.
  population: 20,

  // Soft elements · 3 – 24 · original 10
  // How many soft pools of light make up one form. More = finer
  // structure; fewer = broader, simpler fields.
  blobs: 10,

  // Mutation · 0 – 0.5 · original 0.08
  // How far a child may stray from its parent. Low = the form
  // refines slowly; high = it searches boldly.
  mutation: 0.08,

  // Kept unchanged · 0 – 6 · original 2
  // How many of the best forms pass into the next generation
  // untouched. Keeps what already works from being lost.
  elite: 2,

  /* ---- THE TWO QUALITIES ---- */

  // Presence sought · 0 – 0.8 · original 0.3
  // The share of the field that should carry a step near the
  // threshold of notice. 0.3 = about a third. The form is drawn
  // toward this.
  presenceTarget: 0.3,

  // Presence tolerance · 0.02 – 0.5 · original 0.12
  // How far presence may wander from what is sought and still
  // score well. Wider = more freedom, less pull.
  presenceWidth: 0.12,

  // Roughness sought · 0 – 0.2 · original 0.03
  // How much fine change the field should carry. Low = smooth;
  // high = textured. The second pole the form lives between.
  roughTarget: 0.03,

  // Roughness tolerance · 0.005 – 0.2 · original 0.03
  // How far roughness may wander from what is sought and still
  // score well.
  roughWidth: 0.03,

  // Notice band, lower · 0 – 0.2 · original 0.02
  // The smallest step counted as present, sized against the
  // light around it. Below this a step is too faint to notice.
  weberLow: 0.02,

  // Notice band, upper · 0.02 – 0.6 · original 0.16
  // The largest step still counted as near-threshold. Above this
  // a step is obvious, not sub-perceptual.
  weberHigh: 0.16,

  /* ---- LIGHT ---- */

  // Brightness (Value) · 0.01 – 0.5 · original 0.07
  // How bright the field glows, as Value: the top of the form.
  // Keep it low so the screen reads as light in the room, not a
  // glowing object. Below about 0.1 the steps get coarse; dither
  // helps.
  value: 0.07,

  // Black level (Value) · 0 – 0.2 · original 0
  // The darkest the field goes, as Value. 0 = no light at the
  // bottom. Raise it a hair if the darkest parts vanish entirely
  // on your display.
  blackLevel: 0,

  // Render detail · 0.2 – 1 · original 0.5
  // Internal resolution the field is drawn at, as a fraction of
  // the screen. Lower = softer and cheaper; higher = finer. The
  // screen smooths it either way.
  renderScale: 0.5,

  // Dither · 0 – 2 · original 1
  // Fine grain added to break the banding that 8-bit steps make
  // near black. 0 = none. About 1 hides the steps without
  // reading as noise.
  dither: 1,

  /* ---- RHYTHM ---- */

  // Generation (seconds) · 1 – 60 · original 6
  // How long one generation takes while you watch. The form
  // changes this often. Slow enough that the eye, not the
  // screen, does the forming.
  generationSeconds: 6,

  // Absence boldness · 0 – 3 · original 1
  // How much a long absence between visits emboldens the search.
  // 0 = the form always refines at the same pace; higher =
  // returning after days makes it search wider.
  exploration: 1,

  // Stillness slowing · 0 – 0.9 · original 0.5
  // How much stillness slows the forming while you watch. 0 =
  // steady pace; higher = the softer your gaze, the slower it
  // changes.
  stillnessSlow: 0.5,

  /* ---- CAMERA ---- */

  // Read the room · true or false · original false
  // true = offer to read the room’s light with the camera and
  // set the field’s brightness near your threshold. false =
  // brightness stays at the Value above. The camera is always
  // optional.
  ambientOn: false,

  // Room-lit brightness · 0.01 – 0.5 · original 0.12
  // When the room is bright, the field rises toward this Value
  // so it stays visible. In a dark room it falls toward the
  // Brightness above.
  ambientValue: 0.12,

  /* ---- PAGE ---- */

  // Panel fade (seconds) · 1 – 30 · original 3
  // After this much stillness, the panel and pointer disappear.
  panelFadeSeconds: 3,

  // Visitor brightness keys · true or false · original true
  // true = the up and down arrow keys adjust brightness for a
  // visitor who looks for it. Nothing on the page invites it
  // unless the keysHint words are filled in.
  visitorKeys: true,
};


/* ---- WORDS the visitor reads ---- */
window.FORMING_WORDS = {
  about: "An image finding its own form. It keeps forming while you are here, and between your visits. Nothing here is a picture of something.",
  privacy: "If you let it read the room, the camera image stays on this device. Nothing is recorded or sent. The form is kept on this device only.",
  brightness: "Please set screen brightness to 100%, and turn off Night Shift / True Tone if you can.",
  begin: "Begin",
  readRoom: "Read the room",
  noCamera: "No camera was found, or access was refused. The form continues at its set brightness.",
  noSecure: "The camera needs this page to be opened over https.",
  roomRead: "Room read. The field is set near your light.",
  keysHint: "",
  end: "Rest",
  reset: "Begin again",
  generations: "generations",
  visits: "visits",
};
