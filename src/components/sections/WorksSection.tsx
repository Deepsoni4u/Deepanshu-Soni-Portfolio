                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Challenge
                  </h4>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.challenge}
                  </p>
                </div>

                {/* Outcome */}
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Solution &amp; Outcome
                  </h4>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.outcome}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <h4 className="mb-2.5 text-sm font-semibold text-white">
                    Key Deliverables
                  </h4>

                  <ul className="space-y-2">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-white">
                    Tech Stack
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Buttons */}
                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300"
                  >
                    Close
                  </button>

                  {selectedProject.downloadUrl && (
                    <a
                      href={selectedProject.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-200"
                    >
                      <Download className="h-4 w-4" />
                      Download Plugin (.zip)
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
                  >
                    Build a Similar Project
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
