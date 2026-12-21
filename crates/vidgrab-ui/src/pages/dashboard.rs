//! Modular v0.4.0 UI sections: live stats dashboard, visual media trim bar, and v4 settings.

/// Renders the compact Media Tools modal (visual trim preview & Whisper transcription).
#[must_use]
pub fn render_v4_dashboard_section() -> &'static str {
    r#"
    <div id="modal-tools" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="tools-modal-title">
        <div class="modal" style="max-width:560px;">
            <div class="modal-header">
                <span id="tools-modal-title">Outils média (Trim & Whisper)</span>
                <button id="btn-close-tools" type="button" class="icon-btn" aria-label="Fermer">✕</button>
            </div>
            <div class="modal-body" style="display:flex;flex-direction:column;gap:14px;">
                <label class="form-field">
                    <span>Fichier vidéo ou audio local</span>
                    <input id="trim-file-input" type="file" accept="video/*,audio/*" />
                </label>
                <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
                    <label class="form-field" style="flex:1;min-width:110px;">
                        <span>Début (s)</span>
                        <input id="trim-start-sec" type="number" min="0" value="0" />
                    </label>
                    <label class="form-field" style="flex:1;min-width:110px;">
                        <span>Fin (s)</span>
                        <input id="trim-end-sec" type="number" min="0" value="30" />
                    </label>
                </div>
                <video id="trim-preview-player" controls style="display:none;width:100%;max-height:240px;border-radius:8px;background:#000;"></video>
                <div class="modal-footer-actions" style="justify-content:flex-end;gap:8px;">
                    <button id="btn-trim-preview" type="button" class="btn">▶ Prévisualiser l'extrait</button>
                    <button id="btn-whisper-transcribe" type="button" class="btn btn-primary" title="Transcrire en .srt avec Whisper">🎙️ Transcrire (Whisper)</button>
                </div>
            </div>
        </div>
    </div>
    "#
}

/// Renders the v0.4.0 settings controls (media integrity, post-process pipeline, domain profiles).
#[must_use]
pub fn render_v4_settings_section() -> &'static str {
    r#"
    <label class="check-field"><input id="set-verify-media" type="checkbox" /><span>Vérifier l'intégrité (ffmpeg)</span></label>
    <label class="check-field"><input id="set-pipe-loudnorm" type="checkbox" /><span>Normaliser l'audio (loudnorm)</span></label>
    <label class="check-field"><input id="set-pipe-silence" type="checkbox" /><span>Supprimer les silences</span></label>
    <label class="check-field"><input id="set-pipe-hw" type="checkbox" /><span>Ré-encodage GPU (NVENC/VAAPI/QSV)</span></label>
    "#
}

/// Renders the optional domain profiles JSON textarea outside the checkbox grid.
#[must_use]
pub fn render_v4_domain_profiles_section() -> &'static str {
    r#"
    <label class="form-field">
        <span>Profils par domaine (JSON)</span>
        <textarea id="set-domain-profiles" rows="2" class="mono-textarea" placeholder='[{"domain":"soundcloud.com","media_type":"AudioOnly","audio_format":"Flac"}]'></textarea>
    </label>
    "#
}
