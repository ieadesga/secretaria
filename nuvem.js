/* Sincronizacao na nuvem - IEADESGA - v144 */
(function(){var st=document.createElement('style');st.textContent=".app{padding-top:26px!important;box-sizing:border-box}\n#barraLogin{position:fixed;top:3px;right:14px;z-index:60;display:flex;align-items:center;gap:8px}\n#barraLogin .bl-quem{font-size:11px;line-height:1.25;text-align:right;color:#3c4a52}\n#barraLogin .bl-nome{font-weight:700;display:block}\n#barraLogin .bl-func{font-size:10px;color:#6b7280;display:block}\nbody[data-tema=\"dark\"] #barraLogin .bl-quem{color:#c3d1d8}\nbody[data-tema=\"dark\"] #barraLogin .bl-func{color:#93a4ad}\n#barraLogin .chip{white-space:nowrap}\n.somente-leitura .btn.primary{display:none!important}\n.somente-leitura .month-cell{cursor:default!important}\n#barraLogin .bl-entrar{font-size:13px;font-weight:700;padding:6px 18px;letter-spacing:.3px}\n#telaLogin{position:fixed;inset:0;z-index:200;background:rgba(10,20,26,.55);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;padding:16px}\n#telaLogin .lg-card{background:#fff;color:#1f2933;width:100%;max-width:340px;border-radius:12px;padding:22px 22px 18px;box-shadow:0 18px 50px rgba(0,0,0,.3)}\n#telaLogin h3{margin:0;font-size:17px;color:#0b4f6c}\n#telaLogin .lg-sub{margin:4px 0 16px;font-size:11.5px;color:#6b7280}\n#telaLogin label{display:block;font-size:11px;font-weight:600;color:#6b7280;margin:0 0 4px;letter-spacing:.3px}\n#telaLogin input{width:100%;box-sizing:border-box;padding:9px 11px;font-size:14px;border:1px solid #cfdad7;border-radius:7px;margin-bottom:12px;background:#fff;color:#1f2933}\n#telaLogin input:focus{outline:none;border-color:#0b4f6c;box-shadow:0 0 0 3px rgba(11,79,108,.12)}\n#telaLogin .lg-erro{min-height:16px;font-size:11.5px;color:#c0392b;margin:-6px 0 8px}\n#telaLogin .lg-acoes{display:flex;gap:8px;justify-content:flex-end}\nbody[data-tema=\"dark\"] #telaLogin .lg-card{background:#18232a;color:#e6edf0}\nbody[data-tema=\"dark\"] #telaLogin h3{color:#7fd4e8}\nbody[data-tema=\"dark\"] #telaLogin input{background:#1d272d;color:#e6edf0;border-color:#2e3d47}\nbody[data-tema=\"dark\"] #telaLogin .lg-erro{color:#ff8a80}\n#telaLogin .lg-card{text-align:center}\n#telaLogin .lg-logo{margin:0 0 12px}\n#telaLogin .lg-logo img{max-width:190px;max-height:105px;width:auto;height:auto;object-fit:contain;margin:0 auto;background:transparent!important;padding:0!important;border-radius:0!important}\n#telaLogin h3{font-size:16px;letter-spacing:.2px}\n#telaLogin .lg-sub{margin:3px 0 18px}\n#telaLogin label{text-align:left}\n#telaLogin .lg-erro{text-align:left}\nbody.somente-leitura #telaLogin .btn.primary{display:inline-block!important}\nbody.somente-leitura #telaLogin .btn{display:inline-block!important}\n#telaLogin .lg-acoes{justify-content:space-between;align-items:center;margin-top:2px}\n#telaLogin .lg-visitante{background:transparent;border:1px solid transparent;color:#6b7280;font-size:11.5px;padding:6px 2px;text-decoration:underline;text-underline-offset:2px}\n#telaLogin .lg-visitante:hover{color:#0b4f6c}\nbody[data-tema=\"dark\"] #telaLogin .lg-visitante{color:#93a4ad}\nbody[data-tema=\"dark\"] #telaLogin .lg-visitante:hover{color:#7fd4e8}\n#telaLogin #loginOk{padding:8px 22px;font-weight:700}\n#telaLogin{background:rgba(8,16,21,.82);backdrop-filter:blur(4px)}\n#telaLogin .lg-criar{text-align:center;margin:-2px 0 12px}\n#telaLogin .lg-criar button{background:none;border:none;color:#0b4f6c;font-size:11.5px;text-decoration:underline;text-underline-offset:2px;cursor:pointer;padding:2px}\nbody[data-tema=\"dark\"] #telaLogin .lg-criar button{color:#7fd4e8}\n#barraLogin .bl-eng{font-size:14px;padding:4px 9px;line-height:1}\n#telaConfig{position:fixed;inset:0;z-index:210;background:rgba(8,16,21,.72);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px}\n#telaConfig .cf-card{background:#fff;color:#1f2933;width:100%;max-width:620px;max-height:82vh;overflow-y:auto;border-radius:12px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.32)}\n#telaConfig .cf-topo{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}\n#telaConfig h3{margin:0;font-size:16px;color:#0b4f6c}\n#telaConfig .cf-item{display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #eef2f1;flex-wrap:wrap}\n#telaConfig .cf-quem{flex:1;min-width:150px;line-height:1.25}\n#telaConfig .cf-quem b{display:block;font-size:12.5px}\n#telaConfig .cf-quem span{display:block;font-size:10.5px;color:#6b7280;word-break:break-all}\n#telaConfig select{font-size:11.5px;padding:5px 7px;border:1px solid #cfdad7;border-radius:6px;background:#fff;color:#1f2933}\n#telaConfig .cf-nota{font-size:11px;color:#6b7280;line-height:1.5;margin:14px 0 0;border-top:1px solid #eef2f1;padding-top:12px}\nbody[data-tema=\"dark\"] #telaConfig .cf-card{background:#18232a;color:#e6edf0}\nbody[data-tema=\"dark\"] #telaConfig h3{color:#7fd4e8}\nbody[data-tema=\"dark\"] #telaConfig .cf-item{border-bottom-color:#24313a}\nbody[data-tema=\"dark\"] #telaConfig select{background:#1d272d;color:#e6edf0;border-color:#2e3d47}\nbody[data-tema=\"dark\"] #telaConfig .cf-nota,body[data-tema=\"dark\"] #telaConfig .cf-quem span{color:#93a4ad;border-top-color:#24313a}\n#telaConfig .cf-card{max-width:700px}\n#telaConfig .cf-quem{min-width:130px}\n#telaConfig select{max-width:130px}\n#telaConfig .cf-nome{width:100%;box-sizing:border-box;font-size:12.5px;font-weight:700;padding:5px 7px;border:1px solid #cfdad7;border-radius:6px;background:#fff;color:#1f2933;margin-bottom:2px}\n#telaConfig .cf-nome:focus{outline:none;border-color:#0b4f6c}\nbody[data-tema=\"dark\"] #telaConfig .cf-nome{background:#1d272d;color:#e6edf0;border-color:#2e3d47}\n#telaConfig .cf-nome{width:100%;box-sizing:border-box;font-size:12.5px;font-weight:700;padding:5px 7px;border:1px solid #cfdad7;border-radius:6px;background:#fff;color:#1f2933;margin-bottom:2px}\n#telaConfig .cf-nome:focus{outline:none;border-color:#0b4f6c}\nbody[data-tema=\"dark\"] #telaConfig .cf-nome{background:#1d272d;color:#e6edf0;border-color:#2e3d47}\n#telaSenha{position:fixed;inset:0;z-index:215;background:rgba(8,16,21,.72);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px}\n#telaSenha .lg-card{background:#fff;color:#1f2933;width:100%;max-width:330px;border-radius:12px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.3);text-align:center}\n#telaSenha h3{margin:0 0 2px;font-size:16px;color:#0b4f6c}\n#telaSenha .lg-sub{margin:0 0 16px;font-size:11px;color:#6b7280;word-break:break-all}\n#telaSenha label{display:block;text-align:left;font-size:11px;font-weight:600;color:#6b7280;margin:0 0 4px}\n#telaSenha input{width:100%;box-sizing:border-box;padding:9px 11px;font-size:14px;border:1px solid #cfdad7;border-radius:7px;margin-bottom:12px;background:#fff;color:#1f2933}\n#telaSenha input:focus{outline:none;border-color:#0b4f6c;box-shadow:0 0 0 3px rgba(11,79,108,.12)}\n#telaSenha .lg-erro{min-height:16px;font-size:11.5px;color:#c0392b;text-align:left;margin:-6px 0 8px}\n#telaSenha .lg-acoes{display:flex;justify-content:space-between;align-items:center}\nbody[data-tema=\"dark\"] #telaSenha .lg-card{background:#18232a;color:#e6edf0}\nbody[data-tema=\"dark\"] #telaSenha h3{color:#7fd4e8}\nbody[data-tema=\"dark\"] #telaSenha input{background:#1d272d;color:#e6edf0;border-color:#2e3d47}\nbody[data-tema=\"dark\"] #telaSenha .lg-erro{color:#ff8a80}\nbody.somente-leitura #telaSenha .btn{display:inline-block!important}\n#locationFilter optgroup{font-style:normal;font-weight:700;color:#0b4f6c}\nbody[data-tema=\"dark\"] #locationFilter optgroup{color:#7fd4e8}\n#cartazBox{grid-column:1/-1}\n#cartazBox .cz-atual{display:flex;align-items:center;gap:10px;margin:2px 0 8px;padding:8px;border:1px solid #e2e8e6;border-radius:8px;background:#f7faf9}\n#cartazBox .cz-atual img{max-width:74px;max-height:74px;border-radius:5px;display:block;object-fit:cover}\n#cartazBox .cz-pdf{font-size:12px;color:#0b4f6c;text-decoration:none;font-weight:600;white-space:nowrap}\n#cartazBox .cz-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;align-items:flex-start}\n#cartazBox .cz-info span{font-size:11px;color:#6b7280;word-break:break-all;line-height:1.3}\n#cartazBox .cz-info button{font-size:10.5px;padding:3px 9px;border:1px solid #d9a5a0;background:#fff;color:#b3453b;border-radius:99px;cursor:pointer}\n#cartazBox .cz-info button:disabled{opacity:.5;cursor:default}\n#cartazBox input[type=file]{font-size:11.5px;width:100%;box-sizing:border-box}\n#cartazBox .cz-dica{font-size:10.5px;color:#6b7280;margin-top:4px;line-height:1.4}\nbody[data-tema=\"dark\"] #cartazBox .cz-atual{background:#1d272d;border-color:#2e3d47}\nbody[data-tema=\"dark\"] #cartazBox .cz-pdf{color:#7fd4e8}\nbody[data-tema=\"dark\"] #cartazBox .cz-info span,body[data-tema=\"dark\"] #cartazBox .cz-dica{color:#93a4ad}\nbody[data-tema=\"dark\"] #cartazBox .cz-info button{background:#2a1f1f;border-color:#6b3b36;color:#ff8a80}\n#modalBackdrop,.modal-backdrop{overflow-y:auto!important;align-items:flex-start!important;padding:12px 0!important}\n#modalBackdrop>div,.modal-backdrop>div,.modal{max-height:92vh!important;overflow-y:auto!important;margin:auto!important}\n#modalBackdrop .field,.modal .field{margin-bottom:7px}\n#modalBackdrop label,.modal label{margin-bottom:2px;font-size:10.5px}\n#modalBackdrop input,#modalBackdrop select,#modalBackdrop textarea,.modal input,.modal select,.modal textarea{padding:6px 9px;font-size:13px}\n#modalBackdrop textarea,.modal textarea{min-height:48px;max-height:86px}\n#cartazBox .cz-atual{padding:6px;gap:8px;margin:2px 0 5px}\n#cartazBox .cz-atual img{max-width:52px;max-height:52px}\n#cartazBox .cz-dica{font-size:10px;margin-top:2px}\n#anoFiltro{margin-left:6px;font-weight:600}\n#cartazBox .cz-atual{align-items:flex-start;gap:10px}\n#cartazBox .cz-mini{display:flex;align-items:center;justify-content:center;position:relative;width:76px;min-height:60px;max-height:100px;border:1px solid #dfe7e5;border-radius:6px;background:#fff;overflow:hidden;flex:0 0 auto;text-decoration:none}\n#cartazBox .cz-mini img,#cartazBox .cz-mini canvas{max-width:100%;max-height:100px;display:block;object-fit:contain}\n#cartazBox .cz-mini canvas:not(.pronto){display:none}\n#cartazBox .cz-carregando{font-size:10px;color:#6b7280;letter-spacing:.5px}\n#cartazBox .cz-mini:hover{border-color:#0b4f6c}\n#cartazBox .cz-abrir{font-size:10.5px;color:#0b4f6c;text-decoration:underline;text-underline-offset:2px}\nbody[data-tema=\"dark\"] #cartazBox .cz-mini{background:#12181b;border-color:#2e3d47}\nbody[data-tema=\"dark\"] #cartazBox .cz-abrir{color:#7fd4e8}\n.month-grid,.month-head,.month-days,.week-head{scrollbar-gutter:stable!important;box-sizing:border-box!important;width:100%!important}\n.month-grid{overflow-y:auto!important}\n.month-grid::-webkit-scrollbar,.month-cell::-webkit-scrollbar{width:6px}\n.month-grid::-webkit-scrollbar-thumb,.month-cell::-webkit-scrollbar-thumb{background:rgba(11,79,108,.28);border-radius:99px}\n.topbar,.toolbar{flex-wrap:nowrap!important}\n#anoFiltro{padding-left:6px;padding-right:4px;min-width:0}\nbody[data-tema=\"dark\"] .head,body[data-tema=\"dark\"] *:has(> .head){background:#161f24!important;border-color:#24313a!important}\nbody[data-tema=\"dark\"] .head h2,body[data-tema=\"dark\"] .head h2 *{color:#e6edf0!important}\nbody[data-tema=\"dark\"] .head span,body[data-tema=\"dark\"] .head small,body[data-tema=\"dark\"] .head div{color:#93a4ad!important}\n.month-grid,.month-head,.month-days,.week-head{grid-template-columns:repeat(7,minmax(0,1fr))!important}\n.month-cell,.month-cell *,.month-head>*,.week-head>*{min-width:0!important}\n.month-cell{overflow:hidden}\n.month-event,.event{min-width:0;max-width:100%;box-sizing:border-box;white-space:normal!important;overflow-wrap:anywhere;word-break:break-word;overflow:hidden}\n.month-event b,.event b,.month-event strong,.event strong{overflow-wrap:anywhere}\n.list-item,.list-main{min-width:0;overflow-wrap:anywhere}\n#barraLogin .bl-sino{position:relative}\n#barraLogin .bl-sino.tem{background:#c0392b;border-color:#c0392b;color:#fff}\n#barraLogin .bl-sino i{font-style:normal;font-size:9px;font-weight:700;margin-left:2px}\n#telaAprov{position:fixed;inset:0;z-index:212;background:rgba(8,16,21,.72);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px}\n#telaAprov .cf-card{background:#fff;color:#1f2933;width:100%;max-width:620px;max-height:82vh;overflow-y:auto;border-radius:12px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.32)}\n#telaAprov .cf-topo{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}\n#telaAprov h3{margin:0;font-size:16px;color:#0b4f6c}\n#telaAprov .ap-item{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid #eef2f1;flex-wrap:wrap}\n#telaAprov .cf-quem{flex:1;min-width:180px;line-height:1.3}\n#telaAprov .cf-quem b{display:block;font-size:12.5px}\n#telaAprov .cf-quem span{display:block;font-size:10.5px;color:#6b7280}\n#telaAprov .ap-ok{background:#0d7f5e;border-color:#0d7f5e;color:#fff}\n#telaAprov .ap-no{background:#fff;border-color:#d9a5a0;color:#b3453b}\n#telaAprov .cf-nota{font-size:11px;color:#6b7280;line-height:1.5;margin:14px 0 0;border-top:1px solid #eef2f1;padding-top:12px}\n#apAviso{grid-column:1/-1;font-size:11px;font-weight:600;color:#8a5b00;background:#fff6e0;border:1px solid #f0d79a;border-radius:6px;padding:7px 10px;margin-bottom:8px;line-height:1.4}\nbody[data-tema=\"dark\"] #telaAprov .cf-card{background:#18232a;color:#e6edf0}\nbody[data-tema=\"dark\"] #telaAprov h3{color:#7fd4e8}\nbody[data-tema=\"dark\"] #telaAprov .ap-item{border-bottom-color:#24313a}\nbody[data-tema=\"dark\"] #telaAprov .cf-quem span,body[data-tema=\"dark\"] #telaAprov .cf-nota{color:#93a4ad;border-top-color:#24313a}\nbody[data-tema=\"dark\"] #telaAprov .ap-no{background:#2a1f1f;border-color:#6b3b36;color:#ff8a80}\nbody[data-tema=\"dark\"] #apAviso{background:#2c2415;border-color:#5c4a1f;color:#f0cf8a}\n#czAutor{grid-column:1/-1;font-size:10.5px;color:#6b7280;border-top:1px solid #eef2f1;margin-top:8px;padding-top:7px;line-height:1.4}\nbody[data-tema=\"dark\"] #czAutor{color:#93a4ad;border-top-color:#24313a}\n#avisos{position:fixed;right:14px;bottom:14px;z-index:400;display:flex;flex-direction:column;gap:8px;max-width:340px;pointer-events:none}\n#avisos .av-item{pointer-events:auto;display:flex;align-items:flex-start;gap:8px;background:#0b4f6c;color:#fff;font-size:12px;line-height:1.45;padding:10px 12px;border-radius:8px;box-shadow:0 8px 26px rgba(0,0,0,.28);opacity:1;transition:opacity .35s,transform .35s}\n#avisos .av-item.saindo{opacity:0;transform:translateY(6px)}\n#avisos .av-item span{flex:1}\n#avisos .av-item button{background:none;border:none;color:#fff;font-size:16px;line-height:1;cursor:pointer;padding:0 2px;opacity:.75}\n#avisos .av-item button:hover{opacity:1}\n#avisos .av-info{background:#8a5b00}\n.pendente{position:relative;outline:1.5px dashed #c08a2e!important;outline-offset:-2px;opacity:.88}\n.month-event.pendente::before,.event.pendente::before,.list-item.pendente::before{content:\"\\23F3 \";font-size:10px}\n.list-item.pendente{background:#fffaf0!important}\nbody[data-tema=\"dark\"] .pendente{outline-color:#e0b055!important}\nbody[data-tema=\"dark\"] .list-item.pendente{background:#221c10!important}\n.campo-travado{background:#eef2f1!important;color:#3c4a52!important;cursor:not-allowed;pointer-events:none;opacity:1!important}\nbody[data-tema=\"dark\"] .campo-travado{background:#22313a!important;color:#c3d1d8!important}\n#telaDiag{position:fixed;inset:0;z-index:420;background:rgba(8,16,21,.78);display:flex;align-items:center;justify-content:center;padding:16px}\n#telaDiag .cf-card{background:#fff;color:#1f2933;width:100%;max-width:620px;max-height:84vh;overflow-y:auto;border-radius:12px;padding:18px}\n#telaDiag .cf-topo{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px}\n#telaDiag h3{margin:0;font-size:15px;color:#0b4f6c}\n#telaDiag pre{font-size:11px;line-height:1.55;white-space:pre-wrap;word-break:break-word;background:#f5f8f7;border:1px solid #e2e8e6;border-radius:7px;padding:11px;margin:0;font-family:ui-monospace,Consolas,monospace}\nbody[data-tema=\"dark\"] #telaDiag .cf-card{background:#18232a;color:#e6edf0}\nbody[data-tema=\"dark\"] #telaDiag h3{color:#7fd4e8}\nbody[data-tema=\"dark\"] #telaDiag pre{background:#12181b;border-color:#2e3d47;color:#dbe7ec}\n#telaAprov .ap-recusado{background:#fff6f5}\n#telaAprov .ap-motivo{color:#b3453b!important;font-weight:600}\n#telaAprov .ap-del{background:#fff;border-color:#cfd6d4;color:#6b7280}\n#telaAprov .ap-forma{flex:1 0 100%;margin:8px 0 2px;padding:10px;border:1px solid #f0d79a;background:#fffaf0;border-radius:8px}\n#telaAprov .ap-forma label{display:block;font-size:10.5px;font-weight:700;color:#8a5b00;margin-bottom:5px}\n#telaAprov .ap-forma textarea{width:100%;box-sizing:border-box;font-size:12px;padding:7px 9px;border:1px solid #e0c78a;border-radius:6px;resize:vertical;font-family:inherit}\n#telaAprov .ap-forma-bts{display:flex;gap:6px;justify-content:flex-end;margin-top:7px}\n#telaAprov .ap-confirmar{background:#b3453b;border-color:#b3453b;color:#fff}\n#apAviso.recusado{background:#fdeceb;border-color:#e8b4ae;color:#93342c}\n.recusado{outline:1.5px dashed #c0392b!important;outline-offset:-2px}\n.month-event.recusado::before,.event.recusado::before,.list-item.recusado::before{content:\"\\274C \";font-size:9px}\n.list-item.recusado{background:#fff6f5!important}\nbody[data-tema=\"dark\"] #telaAprov .ap-recusado{background:#241716}\nbody[data-tema=\"dark\"] #telaAprov .ap-forma{background:#2c2415;border-color:#5c4a1f}\nbody[data-tema=\"dark\"] #telaAprov .ap-forma textarea{background:#1d272d;color:#e6edf0;border-color:#5c4a1f}\nbody[data-tema=\"dark\"] #apAviso.recusado{background:#2a1614;border-color:#6b3b36;color:#ff9d94}\nbody[data-tema=\"dark\"] .list-item.recusado{background:#241716!important}\n#barraLogin .bl-sino.espera{background:#8a5b00;border-color:#8a5b00;color:#fff}\n#telaAprov .nt-recusado,#telaAprov .nt-pendente,#telaAprov .nt-aprovado{font-style:normal;font-size:10px;font-weight:700;padding:3px 8px;border-radius:99px;white-space:nowrap}\n#telaAprov .nt-recusado{background:#fdeceb;color:#b3453b;border:1px solid #e8b4ae}\n#telaAprov .nt-pendente{background:#fffaf0;color:#8a5b00;border:1px solid #f0d79a}\n#telaAprov .nt-aprovado{background:#eaf6f1;color:#0d7f5e;border:1px solid #b7ddcd}\n#telaAprov .nt-abrir{background:#fff;border-color:#cfd6d4;color:#3c4a52}\nbody[data-tema=\"dark\"] #telaAprov .nt-recusado{background:#2a1614;color:#ff9d94;border-color:#6b3b36}\nbody[data-tema=\"dark\"] #telaAprov .nt-pendente{background:#2c2415;color:#f0cf8a;border-color:#5c4a1f}\nbody[data-tema=\"dark\"] #telaAprov .nt-aprovado{background:#122a22;color:#7fd8b4;border-color:#2c5a48}\nbody[data-tema=\"dark\"] #telaAprov .nt-abrir{background:#22313a;border-color:#2e3d47;color:#dbe7ec}\n#telaAprov pre{font-size:10.5px;line-height:1.5;white-space:pre-wrap;word-break:break-all;background:#f5f8f7;border:1px solid #e2e8e6;border-radius:7px;padding:10px;margin:10px 0 0;font-family:ui-monospace,Consolas,monospace}\nbody[data-tema=\"dark\"] #telaAprov pre{background:#12181b;border-color:#2e3d47;color:#dbe7ec}\n.event.s-congr,.month-event.s-congr{background:#f0eafc!important;color:#3a1f6b!important;border-right:5px solid #7c3aed!important}\n.month-event.s-congr{border-right-width:4px!important}\n.scope.congr,.list-item .scope.congr{background:#7c3aed!important;color:#fff!important}\nbody[data-tema=\"dark\"] .event.s-congr,body[data-tema=\"dark\"] .month-event.s-congr{background:#2a1f4a!important;color:#e2d9fa!important}\n#apAviso .mod-bts{display:flex;gap:6px;margin-top:8px}\n#apAviso .mod-forma{margin-top:8px}\n#apAviso .mod-forma textarea{width:100%;box-sizing:border-box;font-size:12px;padding:6px 8px;border:1px solid #e0c78a;border-radius:6px;resize:vertical;font-family:inherit;margin-bottom:6px}\n#apAviso .ap-ok{background:#0d7f5e;border-color:#0d7f5e;color:#fff}\n#apAviso .ap-no{background:#fff;border-color:#d9a5a0;color:#b3453b}\n#apAviso .ap-confirmar{background:#b3453b;border-color:#b3453b;color:#fff}\nbody[data-tema=\"dark\"] #apAviso .mod-forma textarea{background:#1d272d;color:#e6edf0;border-color:#5c4a1f}\nbody[data-tema=\"dark\"] #apAviso .ap-no{background:#2a1f1f;border-color:#6b3b36;color:#ff8a80}\n.titulo-clicavel{cursor:pointer;user-select:none}\n.titulo-clicavel:hover{text-decoration:underline;text-underline-offset:3px}\n.titulo-clicavel::after{content:\" \\25BE\";font-size:.8em;opacity:.7}\n#mesPop{position:fixed;z-index:300;background:#fff;border:1px solid #dfe7e5;border-radius:10px;box-shadow:0 12px 34px rgba(0,0,0,.22);padding:10px}\n#mesPop .mp-grade{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}\n#mesPop .mp-mes{font-size:11.5px;font-weight:600;padding:7px 9px;min-width:52px;border:1px solid #dfe7e5;background:#fff;color:#3c4a52;border-radius:6px;cursor:pointer}\n#mesPop .mp-mes:hover{border-color:#0b4f6c;color:#0b4f6c}\n#mesPop .mp-mes.on{background:#0b4f6c;border-color:#0b4f6c;color:#fff}\nbody[data-tema=\"dark\"] #mesPop{background:#18232a;border-color:#2e3d47}\nbody[data-tema=\"dark\"] #mesPop .mp-mes{background:#1d272d;border-color:#2e3d47;color:#c3d1d8}\nbody[data-tema=\"dark\"] #mesPop .mp-mes.on{background:#0d7f9e;border-color:#0d7f9e;color:#fff}\n#travAviso{grid-column:1/-1;font-size:11px;font-weight:600;color:#1f4d5e;background:#e6f0f4;border:1px solid #b9d3dd;border-radius:6px;padding:7px 10px;margin-bottom:8px;line-height:1.4}\nbody[data-tema=\"dark\"] #travAviso{background:#152a33;border-color:#2e4d5a;color:#a9cfdd}\n#barraLogin .bl-voltar{text-decoration:none;display:inline-flex;align-items:center;justify-content:center;min-width:30px}\n.brand-link{display:block;text-decoration:none;color:inherit;transition:opacity .18s,transform .18s;border-radius:8px}\n.brand-link:hover{opacity:.78;transform:translateY(-1px)}\n.brand-link:focus-visible{outline:2px solid #c8b273;outline-offset:3px}\n.scope.congr,.list-item .scope.congr,.list-main .scope.congr{background:#7c3aed!important;color:#fff!important;border-color:#7c3aed!important}\n#versaoAgenda{font-family:ui-monospace,Consolas,monospace;font-size:9.5px;letter-spacing:.1em;color:#9aa9b0;margin:14px 0 0;text-align:center;opacity:.75}\nbody[data-tema=\"dark\"] #versaoAgenda{color:#6c8089}\n#mesLista{margin-left:6px;font-weight:500}\n#apAviso .rec-bts{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:9px}\n#apAviso .rec-dica{flex:1;min-width:180px;font-size:10.5px;font-weight:500;opacity:.9;line-height:1.4}\n#apAviso .rec-excluir{background:#fff;border:1px solid #d9a5a0;color:#b3453b;white-space:nowrap}\n#apAviso .rec-excluir:hover{background:#fdeceb}\n#telaAprov .nt-excluir{background:#fff;border-color:#d9a5a0;color:#b3453b}\nbody[data-tema=\"dark\"] #apAviso .rec-excluir{background:#2a1f1f;border-color:#6b3b36;color:#ff8a80}\nbody[data-tema=\"dark\"] #telaAprov .nt-excluir{background:#2a1f1f;border-color:#6b3b36;color:#ff8a80}\n#deptoBox{grid-column:1/-1}\n.dep-opcoes{display:flex;flex-wrap:wrap;gap:5px;margin-top:2px}\n.dep-op{font-size:10.5px;font-weight:700;letter-spacing:.3px;padding:5px 10px;border-radius:99px;cursor:pointer;border:1.5px solid var(--dc,#cfd6d4);background:#fff;color:var(--dc,#5f7883);transition:.15s}\n.dep-op:hover{filter:brightness(.92)}\n.dep-op.on{background:var(--dc,#5f7883);color:#fff}\n.dep-op:disabled{opacity:.55;cursor:default}\n.dep-dica{display:block;font-size:10.5px;color:#6b7280;margin-top:5px}\nbody[data-tema=\"dark\"] .dep-op{background:#1d272d}\nbody[data-tema=\"dark\"] .dep-op.on{color:#fff}\n.dep-tag{display:inline-block;font-size:9px;font-weight:700;letter-spacing:.3px;color:#fff;padding:1px 6px;border-radius:99px;margin-left:5px;vertical-align:middle;white-space:nowrap}\n.month-event .dep-tag{font-size:8px;padding:0 5px;margin-left:3px}\n#deptoLegenda .dep-chip{border-color:var(--dc,#cfdad7);color:var(--dc,#3c4a52)}\n#deptoLegenda .dep-chip.on{background:var(--dc,#0b4f6c);border-color:var(--dc,#0b4f6c);color:#fff}\n#seqBox .seq-info{grid-column:1/-1}\n#seqBox input[type=number]{width:90px;padding:7px 9px;border:1px solid #cfdad7;border-radius:7px;font-size:14px}\n.seq-dica{display:block;font-size:10.5px;color:#6b7280;margin-top:5px;line-height:1.45}\n.seq-info{font-size:11.5px;color:#1f4d5e;background:#e6f0f4;border:1px solid #b9d3dd;border-radius:7px;padding:8px 11px;line-height:1.6}\n.seq-info b{font-weight:700}\n.seq-apagar{margin-left:6px;background:#fff;border-color:#d9a5a0;color:#b3453b;white-space:nowrap}\nbody[data-tema=\"dark\"] #seqBox input[type=number]{background:#1d272d;color:#e6edf0;border-color:#2e3d47}\nbody[data-tema=\"dark\"] .seq-dica{color:#93a4ad}\nbody[data-tema=\"dark\"] .seq-info{background:#152a33;border-color:#2e4d5a;color:#a9cfdd}\nbody[data-tema=\"dark\"] .seq-apagar{background:#2a1f1f;border-color:#6b3b36;color:#ff8a80}\n#seqBox input[type=date]{padding:7px 9px;border:1px solid #cfdad7;border-radius:7px;font-size:14px;font-family:inherit}\n.seq-opc{font-weight:400;text-transform:none;letter-spacing:0;opacity:.75}\n.seq-dica.bom{color:#2f7d4f;font-weight:600}\n.seq-dica.ruim{color:#b3453b;font-weight:600}\nbody[data-tema=\"dark\"] #seqBox input[type=date]{background:#1d272d;color:#e6edf0;border-color:#2e3d47}\nbody[data-tema=\"dark\"] .seq-dica.bom{color:#7fbb6d}\nbody[data-tema=\"dark\"] .seq-dica.ruim{color:#ff8a80}\n\n#seqBox{grid-column:auto}\n#seqBox.tem-info{grid-column:1/-1}\n#seqBox input[type=date]{width:100%;box-sizing:border-box}\n.month-event>b,.event>b{margin-right:6px}\n.month-event>b{letter-spacing:.2px}\n.list-item .list-main>strong{margin-right:2px}\n.pendente{position:relative;outline:2px dashed #c08a2e!important;outline-offset:-2px;opacity:.92}\n.month-event.pendente,.event.pendente{background-image:repeating-linear-gradient(135deg,rgba(192,138,46,.14) 0 6px,transparent 6px 12px)}\n.list-item.pendente{background-color:#fffaf0!important;background-image:repeating-linear-gradient(135deg,rgba(192,138,46,.1) 0 7px,transparent 7px 14px)}\n.month-event.pendente::before,.event.pendente::before,.list-item.pendente::before{content:\"\\23F3 \";font-size:10px;opacity:.95}\nbody[data-tema=\"dark\"] .pendente{outline-color:#e0b055!important}\nbody[data-tema=\"dark\"] .month-event.pendente,body[data-tema=\"dark\"] .event.pendente{background-image:repeating-linear-gradient(135deg,rgba(224,176,85,.16) 0 6px,transparent 6px 12px)}\nbody[data-tema=\"dark\"] .list-item.pendente{background-color:#221c10!important}\nbody[data-tema=\"dark\"] #telaLogin .lg-sub,body[data-tema=\"dark\"] #telaLogin label{color:#93a4ad}\nbody[data-tema=\"dark\"] #telaSenha .lg-sub,body[data-tema=\"dark\"] #telaSenha label{color:#93a4ad}\nbody[data-tema=\"dark\"] #telaLogin input:focus,body[data-tema=\"dark\"] #telaSenha input:focus,\nbody[data-tema=\"dark\"] #telaConfig .cf-nome:focus{color:#e6edf0;border-color:#7fd4e8;box-shadow:0 0 0 3px rgba(127,212,232,.16)}\nbody[data-tema=\"dark\"] #cartazBox .cz-carregando{color:#93a4ad}\nbody[data-tema=\"dark\"] #cartazBox .cz-mini:hover{border-color:#7fd4e8}\nbody[data-tema=\"dark\"] #telaAprov .ap-forma label{color:#e0c68e}\nbody[data-tema=\"dark\"] #telaAprov .ap-motivo{color:#ff9d94!important}\nbody[data-tema=\"dark\"] .dep-dica{color:#93a4ad}\nbody[data-tema=\"dark\"] #mesPop .mp-mes:hover{border-color:#7fd4e8;color:#7fd4e8}\nbody[data-tema=\"dark\"] #deptoLegenda .dep-chip{color:var(--dc,#c3d1d8)}\nbody[data-tema=\"dark\"] .seq-info b{color:#cfe9f4}\nbody[data-tema=\"dark\"] #telaDiag pre,body[data-tema=\"dark\"] #telaAprov pre{color:#cfe0e6}\n#telaConfig .cf-card{max-width:840px}\n#telaConfig select{max-width:116px}\n#telaConfig .cf-item{gap:6px}\n#btMenu{display:none;position:fixed;left:14px;bottom:16px;z-index:9100;width:50px;height:50px;border-radius:50%;border:0;background:#0b2d3d;box-shadow:0 6px 18px rgba(0,0,0,.34);cursor:pointer;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:0}\n#btMenu span{display:block;width:20px;height:2.4px;border-radius:2px;background:#fff;transition:transform .22s,opacity .18s}\nbody.menu-aberto #btMenu span:nth-child(1){transform:translateY(6.4px) rotate(45deg)}\nbody.menu-aberto #btMenu span:nth-child(2){opacity:0}\nbody.menu-aberto #btMenu span:nth-child(3){transform:translateY(-6.4px) rotate(-45deg)}\n#menuFundo{display:none;position:fixed;inset:0;z-index:9000;background:rgba(8,34,47,.55);opacity:0;transition:opacity .22s}\nbody.menu-aberto #menuFundo{opacity:1}\n@media (max-width:820px){\n #btMenu{display:flex}\n body.menu-aberto #menuFundo{display:block}\n .sidebar{position:fixed!important;top:0!important;left:0!important;bottom:0!important;width:min(78vw,312px)!important;max-width:none!important;margin:0!important;box-sizing:border-box!important;z-index:9050!important;display:block!important;visibility:visible!important;overflow-y:auto!important;transform:translateX(-104%);transition:transform .26s cubic-bezier(.2,.8,.2,1);box-shadow:6px 0 26px rgba(0,0,0,.3);padding-bottom:80px!important}\n body.menu-aberto .sidebar{transform:translateX(0)}\n body.menu-aberto{overflow:hidden}\n #barraLogin{right:8px!important;top:8px!important}\n}\n@media (max-width:820px) and (orientation:landscape){\n #btMenu{width:44px;height:44px;bottom:10px;left:10px}\n}\n#relExcl{position:fixed;inset:0;z-index:9500;background:rgba(8,34,47,.6);display:flex;align-items:center;justify-content:center;padding:18px}\n#relExcl .re-caixa{background:#fff;max-width:560px;width:100%;border-radius:12px;padding:20px 22px;box-shadow:0 26px 60px rgba(0,0,0,.34);max-height:82vh;overflow-y:auto}\n#relExcl .re-topo{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}\n#relExcl .re-topo b{font-size:1.05rem;color:#0b2d3d}\n#relExcl .re-x{background:none;border:0;font-size:1.5rem;line-height:1;color:#6b7280;cursor:pointer}\n#relExcl .re-lista{margin:0;padding-left:20px}\n#relExcl .re-lista li{font-size:12.5px;line-height:1.65;color:#3c4a52;margin-bottom:7px;word-break:break-word}\n#relExcl .re-pe{font-size:11.5px;color:#6b7280;margin:12px 0 0;font-style:italic}\nbody[data-tema=\"dark\"] #relExcl .re-caixa{background:#18232a}\nbody[data-tema=\"dark\"] #relExcl .re-topo b{color:#e6edf0}\nbody[data-tema=\"dark\"] #relExcl .re-lista li{color:#c3d1d8}\nbody[data-tema=\"dark\"] #relExcl .re-pe{color:#93a4ad}\nbody[data-tema=\"dark\"] .calendar-head{background:#161f24!important;border-color:#24313a!important}\nbody[data-tema=\"dark\"] .calendar-head h2,body[data-tema=\"dark\"] .calendar-head h2 *{color:#e6edf0!important}\nbody[data-tema=\"dark\"] .calendar-head span{color:#93a4ad!important}\nbody[data-tema=\"dark\"] .month-head>div{background:#1b242a!important;color:#93a4ad!important}\nbody[data-tema=\"dark\"] .more-events{color:#93a4ad!important}\nbody[data-tema=\"dark\"] .day-number{color:#8fa2ab!important}\n@media (max-width:820px){ body.menu-aberto .main{pointer-events:none} }\n.list-item{align-items:center}\n.list-item .list-main{flex:1 1 auto;min-width:0;text-align:left}\n.list-item.pendente::before,.list-item.recusado::before{flex:0 0 auto;margin-right:4px;align-self:flex-start;margin-top:2px}\n.list-item>.btn{flex:0 0 auto}\n:root{--bg:#eef4f4!important;--text:#16303c!important;--muted:#5f7883!important;--border:#dde7e6!important;--gold:#c8b273!important;--white:#fff!important}\nbody{font-family:Inter,\"Segoe UI\",system-ui,sans-serif!important}\nh1,h2,.calendar-head h2,.p-head h1{font-family:\"Playfair Display\",Georgia,serif!important;letter-spacing:-.01em}\n.top h1,.title h1{font-weight:700}\n.calendar-head h2{font-size:1.45rem;color:#0b2d3d!important}\n.sidebar h4{font-family:ui-monospace,Consolas,monospace!important;font-size:9.5px;letter-spacing:.2em;color:#8a6c26!important}\n.card,.sidebar,.toolbar,.modal{border-color:var(--border)!important}\n.btn{border-radius:9px!important}\n#voltaPortal{display:flex;align-items:center;gap:10px;text-decoration:none;color:#16303c;\n border:1px solid #dde7e6;border-radius:10px;padding:10px 12px;margin:4px 0 14px;\n background:linear-gradient(160deg,#fff,#eaf2f5);transition:.18s}\n#voltaPortal:hover{border-color:#c8b273;transform:translateY(-1px);box-shadow:0 6px 16px rgba(11,45,61,.1)}\n#voltaPortal .vp-seta{font-size:17px;color:#0b4f6c;line-height:1}\n#voltaPortal b{display:block;font-size:13px;font-weight:700;line-height:1.25}\n#voltaPortal small{display:block;font-size:10.5px;color:#5f7883;margin-top:1px}\nbody[data-tema=\"dark\"]{--bg:#0f1b21!important;--text:#e2ecf0!important;--muted:#93a8b1!important;--border:#24343c!important;--white:#16242b!important}\nbody[data-tema=\"dark\"] .calendar-head h2{color:#e6edf0!important}\nbody[data-tema=\"dark\"] .sidebar h4{color:#c3a558!important}\nbody[data-tema=\"dark\"] #voltaPortal{background:linear-gradient(160deg,#16242b,#12202a);border-color:#2a3c45;color:#e2ecf0}\nbody[data-tema=\"dark\"] #voltaPortal .vp-seta{color:#7fd0ea}\nbody[data-tema=\"dark\"] #voltaPortal small{color:#93a8b1}\n.sidebar h4.bloco-titulo{display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;padding:7px 2px;border-radius:6px;transition:background .15s;margin-bottom:4px}\n.sidebar h4.bloco-titulo:hover{background:rgba(11,79,108,.06)}\n.sidebar h4.bloco-titulo:focus-visible{outline:2px solid #c8b273;outline-offset:2px}\n.bloco-seta{font-size:11px;opacity:.65;transition:transform .2s}\n.sidebar h4.bloco-titulo.fechado .bloco-seta{transform:rotate(-90deg)}\n.bloco-corpo{overflow:hidden;transition:max-height .22s ease,opacity .18s;max-height:1200px;opacity:1;margin-bottom:10px}\n.bloco-corpo.fechado{max-height:0;opacity:0;margin-bottom:0;pointer-events:none}\nbody[data-tema=\"dark\"] .sidebar h4.bloco-titulo:hover{background:rgba(127,208,234,.1)}\n.nav-ano{font-family:inherit;font-size:12px;font-weight:600;padding:6px 13px;border:1px solid #cfdad7;border-radius:8px;background:#fff;color:#0b4f6c;cursor:pointer;margin-left:6px}\n.nav-ano:hover{border-color:#0b4f6c;background:#f2f8fb}\n#visaoAno{position:fixed;inset:0;z-index:9400;background:rgba(8,34,47,.62);display:flex;align-items:center;justify-content:center;padding:18px;overflow-y:auto}\n#visaoAno .va-caixa{background:#fff;border-radius:14px;padding:20px 22px 16px;width:100%;max-width:1000px;max-height:92vh;overflow-y:auto;box-shadow:0 26px 60px rgba(0,0,0,.34)}\n#visaoAno .va-topo{display:flex;align-items:center;gap:12px;margin-bottom:16px}\n#visaoAno .va-topo b{font-family:\"Playfair Display\",Georgia,serif;font-size:1.35rem;color:#0b2d3d}\n#visaoAno .va-resumo{font-size:11.5px;color:#5f7883;flex:1}\n#visaoAno .va-x{background:none;border:0;font-size:1.6rem;line-height:1;color:#5f7883;cursor:pointer;padding:0 4px}\n#visaoAno .va-grade{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}\n#visaoAno .va-mes h5{margin:0 0 6px;font-size:11.5px;font-weight:700;color:#0b4f6c;letter-spacing:.02em}\n#visaoAno .va-dias{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}\n#visaoAno .va-dias i{font-style:normal;font-size:9.5px;line-height:18px;height:18px;text-align:center;color:#8a9aa2;border-radius:4px}\n#visaoAno .va-cab{color:#b6c3c9!important;font-weight:700}\n#visaoAno .va-tem{font-weight:700;cursor:pointer}\n#visaoAno .va-tem:hover{filter:brightness(.92);outline:1.5px solid #0b4f6c;outline-offset:-1.5px}\n#visaoAno .va-pend{outline:1.5px dashed #c08a2e;outline-offset:-1.5px}\n#visaoAno .va-legenda{font-size:11px;color:#5f7883;margin:16px 0 0;display:flex;align-items:center;flex-wrap:wrap;gap:4px}\n#visaoAno .va-p{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:middle;margin-right:2px}\n@media(max-width:900px){#visaoAno .va-grade{grid-template-columns:repeat(3,1fr)}}\n@media(max-width:640px){#visaoAno .va-grade{grid-template-columns:repeat(2,1fr)}#visaoAno .va-caixa{padding:16px 14px}}\nbody[data-tema=\"dark\"] .nav-ano{background:#1d272d;border-color:#2e3d47;color:#7fd0ea}\nbody[data-tema=\"dark\"] #visaoAno .va-caixa{background:#16242b}\nbody[data-tema=\"dark\"] #visaoAno .va-topo b{color:#e6edf0}\nbody[data-tema=\"dark\"] #visaoAno .va-mes h5{color:#7fd0ea}\nbody[data-tema=\"dark\"] #visaoAno .va-dias i{color:#6f838d}\n#visaoAno .va-p.p1{background:#dcefe9}\n#visaoAno .va-p.p2{background:#fadedd}\n#visaoAno .va-p.p3{background:#fff;outline:1.5px dashed #c08a2e;outline-offset:-1.5px}\nbody[data-tema=\"dark\"] #visaoAno .va-p.p1{background:#14413f}\nbody[data-tema=\"dark\"] #visaoAno .va-p.p2{background:#3d1f1d}\nbody[data-tema=\"dark\"] #visaoAno .va-p.p3{background:#16242b}\n.app{padding-top:52px!important}\n#barraLogin{top:10px!important;right:16px!important;background:rgba(255,255,255,.92);backdrop-filter:blur(6px);border:1px solid #dde7e6;border-radius:99px;padding:5px 8px 5px 14px;box-shadow:0 4px 14px rgba(11,45,61,.08)}\n#barraLogin .bl-quem{font-size:11.5px;padding-right:2px}\n#barraLogin .bl-nome{font-size:12px}\nbody[data-tema=\"dark\"] #barraLogin{background:rgba(22,36,43,.92);border-color:#2a3c45}\n.sidebar h4.bloco-titulo{background:rgba(11,79,108,.05);padding:8px 10px;font-size:10px;color:#0b4f6c!important;border:1px solid #e2eae8}\n.sidebar h4.bloco-titulo:hover{background:rgba(11,79,108,.1);border-color:#c8b273}\n.bloco-seta{opacity:1;color:#0b4f6c;font-size:12px}\nbody[data-tema=\"dark\"] .sidebar h4.bloco-titulo{background:rgba(127,208,234,.07);color:#7fd0ea!important;border-color:#2a3c45}\nbody[data-tema=\"dark\"] .bloco-seta{color:#7fd0ea}\n.nav-ano{background:#0b4f6c;border-color:#0b4f6c;color:#fff;font-weight:700;letter-spacing:.02em}\n.nav-ano:hover{background:#0b2d3d;border-color:#0b2d3d;color:#fff}\nbody[data-tema=\"dark\"] .nav-ano{background:#1a6d8f;border-color:#1a6d8f;color:#fff}\n@media (max-width:820px){ .app{padding-top:60px!important} #barraLogin{right:8px!important;top:8px!important;padding:4px 6px 4px 10px} }\n@media (min-width:1000px){\n .main{display:flex;flex-direction:column;min-height:calc(100vh - 52px);box-sizing:border-box}\n .main>.card:last-of-type,.main>#calendar{flex:1;display:flex;flex-direction:column;min-height:0}\n #calendar{flex:1;display:flex;flex-direction:column;min-height:0}\n .month-body{flex:1;min-height:0;grid-auto-rows:minmax(0,1fr)}\n .month-cell{min-height:0}\n}\n.seq-dias{display:flex;flex-direction:column;gap:5px;margin:4px 0 6px}\n.seq-dia{display:flex;align-items:center;gap:8px;background:#f2f8fb;border:1px solid #d9e6ec;border-radius:7px;padding:5px 7px}\n.seq-dia.atual{border-color:#0b4f6c;background:#e6f0f5}\n.seq-dia .sd-data{flex:1;font-size:11.5px;font-weight:600;color:#1f4d5e;text-transform:capitalize}\n.seq-dia .sd-hora{width:96px;font-size:12px;padding:4px 6px;border:1px solid #cfdad7;border-radius:6px;font-family:inherit}\n.seq-dia .sd-hora:disabled{background:#eef3f1;color:#7a8b93}\n.seq-dia .sd-x{background:none;border:0;font-size:16px;line-height:1;color:#b3453b;cursor:pointer;padding:0 4px}\n.seq-dia .sd-x:hover{color:#8f2f27}\nbody[data-tema=\"dark\"] .seq-dia{background:#152a33;border-color:#2e4d5a}\nbody[data-tema=\"dark\"] .seq-dia.atual{border-color:#7fd4e8;background:#183642}\nbody[data-tema=\"dark\"] .seq-dia .sd-data{color:#a9cfdd}\nbody[data-tema=\"dark\"] .seq-dia .sd-hora{background:#1d272d;border-color:#2e3d47;color:#e6edf0}";document.head.appendChild(st);})();


/* ===== v134: agenda no celular, o mais parecida possivel com o computador ===== */
(function(){var st=document.createElement('style');st.id='estiloCelular';st.textContent=[
'@media (max-width:820px){',
' .main{padding:8px!important;overflow:visible!important}',
' .top{margin-bottom:8px!important;gap:6px!important;flex-direction:row!important;align-items:center!important}',
' .title h1,.top h1{font-size:19px!important;margin:0!important;line-height:1.2}',
' .title p{display:none!important}',
' .actions .btn{padding:7px 10px!important;font-size:13px!important}',
' .toolbar,.topbar{flex-wrap:wrap!important;gap:6px!important;padding:8px!important;margin-bottom:8px!important}',
' .toolbar .spacer{display:none!important}',
' .toolbar .btn,.toolbar .nav-ano{padding:7px 10px!important;font-size:13px!important;margin-left:0!important}',
' .toolbar .select{padding:7px 8px!important;font-size:13px!important}',
' #anoFiltro{min-width:74px!important;width:auto!important;margin-left:0!important}',
' #mesLista{margin-left:0!important}',
' .toolbar input[type=search]{min-width:0!important;width:100%!important;flex:1 1 100%!important;order:10;padding:7px 9px!important}',
' .calendar-card{overflow-x:auto!important}',
' .calendar-head{padding:9px 10px!important}',
' .calendar-head h2{font-size:1.15rem!important}',
' .calendar-head span{display:none!important}',
' .month-body{min-width:0!important}',
' .month-head div,.month-head>div{padding:6px 0!important;font-size:10px!important}',
' .month-cell{min-height:74px!important;padding:3px 2px!important}',
' .day-number{font-size:11px!important;margin-bottom:2px!important}',
' .month-today .day-number{width:20px!important;height:20px!important}',
' .month-events{gap:2px!important}',
' .month-body .month-event{font-size:8.5px!important;line-height:1.25!important;padding:2px 3px!important;border-left-width:2px!important;',
'   display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal!important;word-break:break-word}',
' .month-body .month-event.s-setor,.month-body .month-event.s-campo,.month-body .month-event.s-congr{border-right-width:2px!important}',
' .month-body .month-event>b,.month-body .month-event .dep-tag{display:none!important}',
' .month-body .month-event.pendente::before,.month-body .month-event.recusado::before{font-size:8px!important}',
' .more-events{font-size:9px!important;padding:1px 2px!important}',
' .list-view{padding:8px!important}',
' .list-item{padding:10px 6px!important}',
'}'
].join('\n');document.head.appendChild(st);})();

/* ===== SINCRONIZACAO NA NUVEM - IEADESGA ===== */
const SUPA_URL='https://sblvlwzhwtlgbbabhwhj.supabase.co';
const SUPA_KEY='sb_publishable_Obrj650fuqadUh4sQjWliA_U0LPE6zG';

let sb=null, usuario=null, perfil=null, pausado=false, idsRemotos=new Set();
let ultimoEstado={}, donos={}, chaveEventos=null, _origSet=null;
let CONGREGACOES=[], _rotuloTodas=null, _jaConferiu=false, _avisouCampos=false;
let _cartazPendente=null, _anoLido=null, _alinhouLog=false;
let aprovados={}, _pendentes=[], _nomesPerfis={}, recusas={}, _recusasVistas={};
let _logouMarcas=false, _logouLeitura=false, _avisouErroLeitura=false;
let _ultPend=-1,_ultMarc=-1;
let janelaExclusao=0, _servidor=[], _erroPendentes=null, baixouUmaVez=false;
let naoEscreve={}, naoApaga={}, jaAvisouRecusa={};

const NOMES_PAPEL={sistema:'Administrador do sistema',admin:'Secretaria Geral',secretario:'Secret\u00e1rio do Setor',secretario_congr:'Secret\u00e1rio de Congrega\u00e7\u00e3o',departamento:'Departamento',leitor:'Leitor'};

function ehDepartamento(){return !!perfil&&perfil.papel==='departamento'}
function ehRestrito(){return !!perfil&&(perfil.papel==='secretario'||perfil.papel==='secretario_congr'||perfil.papel==='departamento')}

function ehSecretaria(){
 if(!perfil)return false;
 return perfil.papel==='admin'||perfil.papel==='sistema';
}
function ehSistema(){
 return !!perfil&&perfil.papel==='sistema';
}

async function carregarPerfil(){
 perfil=null;
 if(!sb||!usuario)return;
 const r=await sb.from('perfis').select('nome,papel,setor,congregacao,departamento,ativo').eq('user_id',usuario.id).maybeSingle();
 if(!r.error&&r.data)perfil=r.data;
}

function textoFuncao(){
 if(!perfil)return 'Sem perfil definido';
 const base=NOMES_PAPEL[perfil.papel]||perfil.papel;
 if(perfil.papel==='departamento')return 'Departamento '+(perfil.departamento||'');
 if(perfil.papel==='secretario'&&perfil.setor)return 'Secret\u00e1rio \u2013 '+perfil.setor;
 if(perfil.papel==='secretario_congr'&&perfil.congregacao)return 'Secret\u00e1rio \u2013 '+perfil.congregacao;
 return base;
}

function carregarSDK(){return new Promise(function(ok,err){
 if(window.supabase&&window.supabase.createClient){ok();return}
 const s=document.createElement('script');
 s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
 s.onload=function(){ok()};
 s.onerror=function(){err()};
 document.head.appendChild(s);
});}

async function baixarNuvem(){
 if(!sb||pausado)return;
 const r=await sb.from('eventos').select('id,dados,criado_por,aprovado,recusa');
 if(r.error){
  console.log('[nuvem] ERRO na leitura do servidor:',r.error.message,r.error);
  if(!_avisouErroLeitura){
   _avisouErroLeitura=true;
   aviso('N\u00e3o consegui ler os eventos do servidor: '+r.error.message);
  }
  return;
 }
 _avisouErroLeitura=false;
 if(!_logouLeitura){
  _logouLeitura=true;
  const pend=(r.data||[]).filter(function(x){return x.aprovado===false}).length;
  const rec=(r.data||[]).filter(function(x){return !!x.recusa}).length;
  console.log('[nuvem] leitura ok:',(r.data||[]).length,'eventos |',pend,
              'com aprovado=false |',rec,'com recusa |',
              'sessao:',usuario?usuario.email:'sem login',
              '| papel:',(perfil&&perfil.papel)||'-');
 }
 donos={};aprovados={};recusas={};
 r.data.forEach(function(x){
  donos[String(x.id)]=x.criado_por;
  aprovados[String(x.id)]=x.aprovado;
  if(x.recusa)recusas[String(x.id)]=x.recusa;
 });
 avisarAutorRecusas();
 atualizarSino();

 // a leitura esta concluida a partir daqui: o envio ja pode acontecer
 idsRemotos=new Set(r.data.map(function(x){return String(x.id)}));
 baixouUmaVez=true;
 limparLixeiraAntiga(idsRemotos);
 const novos=r.data.map(function(x){
  const e=Object.assign({},x.dados);e.id=x.id;return e;
 });
 const iguais=JSON.stringify(novos)===JSON.stringify(events);
 const antes=ultimoEstado;
 ultimoEstado={};
 novos.forEach(function(e){ultimoEstado[String(e.id)]=JSON.stringify(e)});

 if(usuario){
  // v132: mudancas feitas por OUTRAS pessoas entram na tela antes de comparar.
  // Sem isso, um evento novo de outra pessoa parecia "excluido aqui" (e era barrado),
  // e uma edicao alheia era sobrescrita pela copia antiga desta tela.
  const doServidor={};
  novos.forEach(function(e){doServidor[String(e.id)]=e});
  let trouxe=false;
  for(let i=events.length-1;i>=0;i--){
   const k=String(events[i].id);
   const naoMexiAqui=(k in antes)&&JSON.stringify(events[i])===antes[k];
   if(!naoMexiAqui)continue;
   if(!(k in doServidor)){events.splice(i,1);trouxe=true}
   else if(ultimoEstado[k]!==antes[k]){events[i]=doServidor[k];trouxe=true}
  }
  const naTela=new Set(events.map(function(e){return String(e.id)}));
  novos.forEach(function(e){
   const k=String(e.id);
   if(!naTela.has(k)&&!(k in antes)&&!lixeira[k]){events.push(e);trouxe=true}
  });
  if(trouxe){gravarLocal();render()}
  marcarAutor();
  if(haDiferenca()){
   // ha coisa local ainda nao enviada: manda agora e deixa a proxima leitura reconciliar,
   // para nao apagar da tela um evento recem-criado
   await enviarNuvem();
   return;
  }
 }

 if(iguais){
  // nada mudou na lista, mas as marcacoes precisam ser aplicadas de todo modo
  marcarPendentesNaTela();
  aplicarClasseAmbito();
  aplicarTagsDepto();
  montarLegendaDepto();
  return;
 }
 const naoEnviados=events.filter(function(e){
  const k=String(e.id);
  return !idsRemotos.has(k) && !lixeira[k];
 });
 if(naoEnviados.length){
  console.log('[nuvem] preservando',naoEnviados.length,'evento(s) ainda nao enviado(s)');
 }
 pausado=true;
 events.length=0;
 novos.forEach(function(e){if(!lixeira[String(e.id)])events.push(e)});
 naoEnviados.forEach(function(e){events.push(e)});
 gravarLocal();
 pausado=false;
 render();
 marcarPendentesNaTela();
 if(typeof montarTodosChips==='function')montarTodosChips();
}

async function enviarNuvem(){
 if(!sb||!usuario||pausado)return;
 if(!baixouUmaVez){
  console.log('[nuvem] envio adiado: primeira leitura do servidor ainda nao concluida');
  return;
 }
 const atuais={}, mudados=[];
 if(purgarLixeira())return;
 events.forEach(function(e){
  const k=String(e.id), s=JSON.stringify(e);
  if(lixeira[k])return;
  atuais[k]=s;
  if(naoEscreve[k]===s)return;
  if(ultimoEstado[k]!==s)mudados.push({id:k,dados:e,atualizado_em:new Date().toISOString()});
 });

 let criados=0, salvos=0;
 const recusados=[];

 for(let i=0;i<mudados.length;i++){
  const x=mudados[i];
  const eraNovo=!(x.id in ultimoEstado);
  const carga=Object.assign({},x);
  if(eraNovo&&usuario)carga.criado_por=usuario.id;
  const r=await sb.from('eventos').upsert([carga]);
  if(r.error){
   naoEscreve[x.id]=JSON.stringify(x.dados);
   console.log('[nuvem] recusado:',x.dados.title,'| setor:',x.dados.setor,
               '| location:',x.dados.location,'|',r.error.message);
   if(!jaAvisouRecusa[x.id]){
    jaAvisouRecusa[x.id]=true;
    recusados.push({id:x.id,titulo:x.dados.title||'(sem titulo)',novo:eraNovo,msg:r.error.message});
   }
  }else{
   delete naoEscreve[x.id];
   ultimoEstado[x.id]=JSON.stringify(x.dados);
   salvos++;
   if(eraNovo){
    criados++;
    donos[x.id]=usuario.id;
    if(!ehSecretaria()){
     aprovados[x.id]=false;
     delete recusas[x.id];
    }else{
     aprovados[x.id]=true;
    }
   }
  }
 }

 const faltando=[];
 Object.keys(ultimoEstado).forEach(function(k){if(!(k in atuais))faltando.push(k)});

 const meus=[], alheios=[];
 faltando.forEach(function(k){
  if(donos[k]===usuario.id||temIntencao(k))meus.push(k);else alheios.push(k);
 });

 if(faltando.length){
  _passosExcl=[];
  passoExcl('Sumiram da lista local: '+faltando.join(', '));
  passoExcl('Seu papel: '+((perfil&&perfil.papel)||'sem perfil')+
            ' | seu id: '+(usuario?String(usuario.id).slice(0,8):'-'));
  faltando.forEach(function(k){
   passoExcl('Evento '+k+' \u2014 autor registrado: '+
     (donos[k]?String(donos[k]).slice(0,8):'nenhum')+
     ' | aprovado: '+String(aprovados[k])+
     ' | autoriza\u00e7\u00e3o: '+motivoIntencao(k));
  });
  console.log('[excluir] faltando:',faltando,
              '| autorizados:',meus,'| ignorados:',alheios,
              '| papel:',(perfil&&perfil.papel),
              '| donos:',faltando.map(function(k){return k+'='+(donos[k]||'sem dono')}).join(', '),
              '| intencao:',faltando.map(function(k){return k+'='+temIntencao(k)}).join(', '),
              '| naoApaga:',Object.keys(naoApaga).join(',')||'nenhum');
 }

 if(alheios.length){
  passoExcl('BARRADO PELA PROTECAO LOCAL: '+alheios.join(', ')+
            ' \u2014 o clique no botao Excluir nao foi capturado.');
  mostrarRelatorioExcl();
  aviso('A prote\u00e7\u00e3o local barrou a exclus\u00e3o. Veja o detalhamento na tela.');
  await baixarNuvem();
 }

 if(meus.length>3){
  console.log('[nuvem] exclusao em massa ignorada:',meus.length);
  aviso('A agenda ficou fora de sincronia e nada foi exclu\u00eddo, por seguran\u00e7a. '+
        'Recarregue a p\u00e1gina.');
  await baixarNuvem();
 }else{
  for(let i=0;i<meus.length;i++){
   const k=meus[i];
   if(naoApaga[k]){
    console.log('[excluir]',k,'ja marcado como nao apagavel nesta sessao');
    aviso('Este evento j\u00e1 foi recusado pelo servidor nesta sess\u00e3o. '+
          'Recarregue a p\u00e1gina e tente de novo.');
    continue;
   }
   const d=await sb.from('eventos').delete().eq('id',k).select('id');
   passoExcl('Pedido de exclusao enviado para '+k+' \u2014 resposta: '+
     (d.error?('ERRO '+d.error.message):((d.data||[]).length+' linha(s) apagada(s)')));
   if(d.error){
    mostrarRelatorioExcl();
    aviso('O servidor recusou a exclus\u00e3o: '+d.error.message);
    continue;
   }
   if(!d.data||!d.data.length){
    const res=await tratarExclusaoSemEfeito(k,'excluir um dos eventos');
    passoExcl('Conferencia no servidor: '+res);
    if(res==='recusado'||res==='erro')mostrarRelatorioExcl();
    if(res==='recusado'){
     naoApaga[k]=true;
     await baixarNuvem();
     return;
    }
    continue;
   }
   delete ultimoEstado[k];
   delete intencaoExcluir[k];
   marcarExcluido(k);
   passoExcl('Evento '+k+' removido do servidor e anotado como excluido.');
  }
 }

 if(salvos){marcarPendentesNaTela();atualizarSino()}
 if(recusados.length)descartarRecusados(recusados);

 if(criados)await baixarNuvem();

 if(criados&&!ehSecretaria()){
  aviso('Evento criado e enviado para aprova\u00e7\u00e3o da Secretaria Geral. '+
        'Ele ainda n\u00e3o aparece para as outras pessoas.','info');
 }else if(salvos&&!ehSecretaria()){
  aviso('Altera\u00e7\u00e3o salva e enviada para aprova\u00e7\u00e3o.','info');
 }

 idsRemotos=new Set(Object.keys(ultimoEstado));
}

function descartarRecusados(lista){
 const orfaos=[], mantidos=[];
 lista.forEach(function(r){
  if(r.novo)orfaos.push(r.id);
  else mantidos.push(r);
 });

 if(orfaos.length){
  for(let i=events.length-1;i>=0;i--){
   if(orfaos.indexOf(String(events[i].id))>=0)events.splice(i,1);
  }
  gravarLocal();
  render();
  const nomes=lista.filter(function(r){return r.novo})
                   .map(function(r){return '"'+r.titulo+'"'}).join(', ');
  aviso('N\u00e3o foi poss\u00edvel salvar '+nomes+'. Confira se o setor e a congrega\u00e7\u00e3o '+
        'do evento s\u00e3o exatamente os do seu perfil. O evento foi removido da sua tela.');
 }

 if(mantidos.length){
  aviso('Sem permiss\u00e3o para alterar '+
        mantidos.map(function(r){return '"'+r.titulo+'"'}).join(', ')+
        '. Voc\u00ea s\u00f3 pode editar eventos criados por voc\u00ea que ainda n\u00e3o foram aprovados.');
  baixarNuvem();
 }
}

function avisarRecusa(msg){
 if(!perfil){toast('Entre para editar a agenda');return}
 if(perfil.papel==='secretario'||perfil.papel==='secretario_congr'){
  aviso('Recusado pelo servidor. Confira se setor e congrega\u00e7\u00e3o do evento batem com o seu perfil. '+
        'Detalhe: '+String(msg).slice(0,120));
 }else{
  toast('Altera\u00e7\u00e3o recusada pelo servidor');
 }
 console.log('recusa do banco:',msg);
}

function gravarLocal(){
 try{
  if(!chaveEventos)chaveEventos=descobrirChave();
  if(!chaveEventos)return false;
  const txt=JSON.stringify(events);
  if(_origSet)_origSet(chaveEventos,txt);
  else localStorage.setItem(chaveEventos,txt);
  return true;
 }catch(e){console.log('[nuvem] nao consegui gravar local:',e.message);return false}
}

const CHAVE_AGENDA='ieadesga_setor4_agenda_v1';

function descobrirChave(){
 if(localStorage.getItem(CHAVE_AGENDA)!==null)return CHAVE_AGENDA;
 for(let i=0;i<localStorage.length;i++){
  const k=localStorage.key(i);
  const v=localStorage.getItem(k);
  if(!v||v.indexOf('"title"')<0||v.indexOf('"date"')<0)continue;
  try{if(Array.isArray(JSON.parse(v)))return k}catch(e){}
 }
 return CHAVE_AGENDA;
}

function instalarGancho(){
 _origSet=localStorage.setItem.bind(localStorage);
 localStorage.setItem=function(k,v){
  _origSet(k,v);
  if(k===CHAVE_ATIV)return;
  try{
   if(typeof v==='string'&&v.indexOf('"title"')>=0&&v.indexOf('"date"')>=0){
    const p=JSON.parse(v);
    if(Array.isArray(p))chaveEventos=k;
   }
  }catch(e){}
  janelaExclusao=Date.now()+2500;
  clearTimeout(window._tmrNuvem);
  window._tmrNuvem=setTimeout(sincronizarLocal,250);
 };
}

function sincronizarLocal(){
 if(!usuario||pausado)return;
 aplicarDeptoPendente();
 aplicarCartazPendente();
 aplicarSequencia();
 window._idRecemCriado=null;
 marcarAutor();
 enviarNuvem();
}

function haDiferenca(){
 const vistos={};
 for(let i=0;i<events.length;i++){
  const k=String(events[i].id);
  vistos[k]=1;
  if(ultimoEstado[k]!==JSON.stringify(events[i]))return true;
 }
 for(const k in ultimoEstado){if(!(k in vistos))return true}
 return false;
}

function vigiarAgenda(){
 setInterval(function(){
  if(!usuario||pausado)return;
  if(haDiferenca())sincronizarLocal();
 },3000);
}

function montarBarraLogin(){
 let box=document.getElementById('barraLogin');
 if(!box){
  box=document.createElement('div');
  box.id='barraLogin';
  // v134: fica no body; dentro da barra lateral ele sumia no celular junto com a gaveta
  document.body.appendChild(box);
 }
 atualizarBarraLogin();
}

function atualizarBarraLogin(){
 const box=document.getElementById('barraLogin');
 if(!box)return;
 if(usuario){
  const nome=(perfil&&perfil.nome)?perfil.nome:usuario.email;
  const chave='<button type="button" class="chip bl-eng" onclick="abrirTrocaSenha()" title="Trocar minha senha">\ud83d\udd11</button>';
  const voltar='<a class="chip bl-eng bl-voltar" href="index.html" title="Voltar \u00e0 Secretaria">\u2190</a>';
  const criaEventos=perfil&&(ehSecretaria()||perfil.papel==='secretario'||perfil.papel==='secretario_congr');
  const sino=criaEventos
   ?'<button type="button" class="chip bl-eng bl-sino" onclick="abrirSino()" title="Notifica\u00e7\u00f5es">\ud83d\udd14<i id="blQtd"></i></button>'
   :'';
  const eng=(ehSecretaria())
   ?'<button type="button" class="chip bl-eng" onclick="abrirConfig()" title="Acessos da equipe">\u2699</button>'
   :'';
  const funcao=textoFuncao();
  const iguais=(semAcento(nome).trim()===semAcento(funcao).trim());
  box.innerHTML='<div class="bl-quem"><span class="bl-nome">'+nome+'</span>'+
   (iguais?'':'<span class="bl-func">'+funcao+'</span>')+'</div>'+voltar+sino+chave+eng+
   '<button type="button" class="chip" onclick="sairNuvem()">Sair</button>';
 }else{
  box.innerHTML='<a class="chip bl-eng bl-voltar" href="index.html" title="Voltar \u00e0 Secretaria">\u2190</a>'+
   '<button type="button" class="chip on bl-entrar" onclick="entrarNuvem()">Entrar</button>';
 }
 document.body.classList.toggle('somente-leitura',!usuario);
}

function entrarNuvem(){
 if(!sb){toast('Nuvem indispon\u00edvel');return}
 if(document.getElementById('telaLogin')){document.getElementById('loginEmail').focus();return}
 const bg=document.createElement('div');
 bg.id='telaLogin';
 bg.innerHTML=
  '<div class="lg-card" role="dialog" aria-modal="true" aria-label="Entrar na agenda">'+
   '<div class="lg-logo"></div>'+
   '<h3>Agenda Anual IEADESGA</h3>'+
   '<label for="loginEmail">E-mail</label>'+
   '<input id="loginEmail" type="email" autocomplete="username" spellcheck="false">'+
   '<label for="loginSenha">Senha</label>'+
   '<input id="loginSenha" type="password" autocomplete="current-password">'+
   '<div id="loginErro" class="lg-erro"></div>'+
   '<div class="lg-acoes">'+
    '<button type="button" class="btn lg-visitante" id="loginCancelar">Ver como visitante</button>'+
    '<button type="button" class="btn primary" id="loginOk">Entrar</button>'+
   '</div>'+
  '</div>';
 document.body.appendChild(bg);
 const caixa=bg.querySelector('.lg-logo');
 document.querySelectorAll('.brand img').forEach(function(img){
  const c=img.cloneNode(true);
  c.removeAttribute('style');
  caixa.appendChild(c);
 });
 if(!caixa.children.length)caixa.remove();
 document.getElementById('loginCancelar').onclick=fecharLogin;
 document.getElementById('loginOk').onclick=fazerLogin;
 bg.addEventListener('keydown',function(ev){
  if(ev.key==='Enter')fazerLogin();
 });
 setTimeout(function(){document.getElementById('loginEmail').focus()},60);
}

function fecharLogin(){
 const bg=document.getElementById('telaLogin');
 if(bg)bg.remove();
 try{sessionStorage.setItem('jaViuLogin','1')}catch(e){}
}

async function fazerLogin(){
 const em=document.getElementById('loginEmail'),
       se=document.getElementById('loginSenha'),
       er=document.getElementById('loginErro'),
       bt=document.getElementById('loginOk');
 if(!em.value.trim()){er.textContent='Informe o e-mail.';em.focus();return}
 if(!se.value){er.textContent='Informe a senha.';se.focus();return}
 er.textContent='';
 bt.disabled=true;bt.textContent='Verificando...';
 const r=await sb.auth.signInWithPassword({email:em.value.trim(),password:se.value});
 if(r.error){
  er.textContent='E-mail ou senha incorretos.';
  bt.disabled=false;bt.textContent='Entrar';
  se.value='';se.focus();
  return;
 }
 fecharLogin();
 await carregarPerfil();
 atualizarBarraLogin();
 toast('Bem-vindo, '+((perfil&&perfil.nome)?perfil.nome:'')+'!');
 baixarNuvem();
}

async function sairNuvem(){
 if(!sb)return;
 await sb.auth.signOut();
 usuario=null;perfil=null;
 _recusasVistas={};
 try{sessionStorage.removeItem('jaViuLogin')}catch(e){}
 ['telaConfig','telaAprov','telaSenha','telaDiag'].forEach(function(x){
  const el=document.getElementById(x);
  if(el)el.remove();
 });
 atualizarBarraLogin();
 await baixarNuvem();
 aviso('Voc\u00ea saiu. Voltando para a Secretaria...');
 setTimeout(function(){location.href='index.html'},1200);
}

async function iniciarNuvem(){
 try{await carregarSDK()}
 catch(e){toast('Sem internet - modo local');return}
 sb=window.supabase.createClient(SUPA_URL,SUPA_KEY);
 const s=await sb.auth.getSession();
 usuario=(s.data&&s.data.session)?s.data.session.user:null;
 sb.auth.onAuthStateChange(async function(_ev,sess){
  usuario=sess?sess.user:null;
  await carregarPerfil();
  atualizarBarraLogin();
  if(_ev==='PASSWORD_RECOVERY'){
   fecharLogin();
   try{sessionStorage.setItem('jaViuLogin','1')}catch(e){}
   setTimeout(function(){
    abrirTrocaSenha();
    toast('Defina sua nova senha');
   },400);
  }
 });
 await carregarPerfil();
 await carregarCongregacoes();
 injetarFiltroCongregacoes();
 ligarLogoPortal();
 ajustarTitulo();
 ligarTituloMes();
 corrigirFaixaMes();
 garantirAmbito();
 aplicarClasseAmbito();
 aplicarTagsDepto();
 montarLegendaDepto();
 ajustarChipsCongr();
 const _ss=document.getElementById('setorFilter');
 if(_ss)_ss.addEventListener('change',function(){setTimeout(ajustarChipsCongr,0)});
 montarSeletorAno();
 montarFiltroMes();
 limparTextos();
 setTimeout(alinharGrade,150);
 setTimeout(alinharGrade,600);
 if(usuario)marcarAtividade();
 purgarLixeira();
 contarPendentes(true);
 abrirPainelPorURL();
 setInterval(function(){contarPendentes(false)},60000);
 vigiarAgenda();
 ligarInjecaoNoRender();
 montarBarraLogin();
 instalarGancho();
 /* a entrada agora e feita pelo portal (index.html) */
 await baixarNuvem();
 setInterval(baixarNuvem,8000);
}


function acharModal(){
 return document.getElementById('modalBackdrop')||document.querySelector('.modal-backdrop')||document.querySelector('.modal');
}

function travarModalLeitura(id){
 const m=acharModal();
 if(!m)return;
 let travar=false, motivo='';
 if(!usuario){travar=true}
 else if(ehSecretaria()){travar=false}
 else if(ehRestrito()){
  const k=String(id||'');
  const semDono=!(k in donos)||donos[k]==null;
  const aindaNaoEnviado=!(k in ultimoEstado);
  const meu=(donos[k]===usuario.id)||(semDono&&aindaNaoEnviado);
  if(id&&!meu){travar=true;motivo='outro'}
  else if(id&&aprovados[k]===true){travar=true;motivo='publicado'}
 }else{travar=true}
 m.querySelectorAll('button').forEach(function(b){
  const t=(b.textContent||'').toLowerCase();
  if(/excluir|apagar|remover|deletar|salvar|criar|adicionar/.test(t)){
   b.style.display=travar?'none':'';
  }
 });
 m.querySelectorAll('input,select,textarea').forEach(function(c){c.disabled=travar});
 avisoTravado(m,motivo);
 if(!travar&&ehRestrito())fixarEscopo(m,!id);
}

function fixarEscopo(m,novo){
 limitarAmbito(m,novo);
 if(ehDepartamento())return;
 const soCongr=(perfil.papel==='secretario_congr');
 const congr=perfil.congregacao||'';
 const setorDest=perfil.setor||(congr?setorDaCongregacao(congr):'');

 const cSetor=acharCampoSetor(m);
 if(cSetor&&setorDest)travarCampo(cSetor,setorDest);

 const cLocal=acharCampoCongregacao(m);
 if(cLocal){
  if(congr){
   travarCampo(cLocal,congr);
  }else if(setorDest&&cLocal.tagName==='SELECT'){
   const lista=CONGREGACOES.filter(function(c){return c.setor===setorDest})
                           .map(function(c){return c.nome});
   const atual=cLocal.value;
   let html='<option value="">Escolha a congrega\u00e7\u00e3o</option>';
   lista.forEach(function(n){
    html+='<option value="'+n+'"'+(n===atual?' selected':'')+'>'+n+'</option>';
   });
   cLocal.innerHTML=html;
   cLocal.disabled=false;
   if(!atual&&lista.length===1)cLocal.value=lista[0];
  }
 }
}

function travarCampo(el,valor){
 if(!el)return;
 el.disabled=false;
 if(el.tagName==='SELECT'){
  el.innerHTML='<option value="'+valor+'" selected>'+valor+'</option>';
  el.value=valor;
 }else{
  el.value=valor;
  el.readOnly=true;
 }
 el.classList.add('campo-travado');
 el.setAttribute('data-travado','1');
}

function setorDaCongregacao(nome){
 const c=CONGREGACOES.filter(function(x){return x.nome===nome})[0];
 return c?c.setor:'';
}

function acharCampoCongregacao(m){
 const ids=['fLocation','fLocal','fCongregacao','fCongregation','fLocalidade'];
 for(let i=0;i<ids.length;i++){
  const el=document.getElementById(ids[i]);
  if(el)return el;
 }
 const labels=m.querySelectorAll('label');
 for(let i=0;i<labels.length;i++){
  const lb=labels[i];
  if(!/congrega|local/i.test(lb.textContent||''))continue;
  if(lb.htmlFor){
   const el=document.getElementById(lb.htmlFor);
   if(el)return el;
  }
  const cx=(lb.closest?lb.closest('.field'):null)||lb.parentElement;
  const el2=cx?cx.querySelector('select,input:not([type=hidden])'):null;
  if(el2)return el2;
 }
 const nomes=CONGREGACOES.map(function(c){return c.nome});
 const cand=m.querySelectorAll('select,input');
 for(let i=0;i<cand.length;i++){
  if(cand[i].value&&nomes.indexOf(cand[i].value)>=0)return cand[i];
 }
 return null;
}

function acharCampoSetor(m){
 const ids=['fSetor','fSector'];
 for(let i=0;i<ids.length;i++){
  const el=document.getElementById(ids[i]);
  if(el)return el;
 }
 const labels=m?m.querySelectorAll('label'):[];
 for(let i=0;i<labels.length;i++){
  const lb=labels[i];
  const t=(lb.textContent||'');
  if(!/setor/i.test(t)||/\u00e2mbito|ambito/i.test(t))continue;
  if(lb.htmlFor){
   const el=document.getElementById(lb.htmlFor);
   if(el)return el;
  }
  const cx=(lb.closest?lb.closest('.field'):null)||lb.parentElement;
  const el2=cx?cx.querySelector('select,input'):null;
  if(el2)return el2;
 }
 return null;
}

try{
 if(typeof openModal==='function'){
  const _abrir=openModal;
  openModal=function(id){
   if(!usuario&&!id){toast('Entre para criar eventos');return}
   _abrir.apply(null,arguments);
   setTimeout(function(){
    const m=acharModal();
    if(id){delete naoEscreve[String(id)];delete naoApaga[String(id)]}
    if(!id)_seqPendente=null;
    if(m)m.querySelectorAll('[data-travado]').forEach(function(el){
     el.removeAttribute('data-travado');el.classList.remove('campo-travado');el.readOnly=false;
    });
    garantirAmbito();
    if(m)prepararCongregacaoModal(m);
    travarModalLeitura(id);
    if(m)prepararCartaz(m,id);
    if(m)prepararDepto(m,id);
    if(m)prepararSequencia(m,id);
    if(m)ocultarCampos(m);
    if(m)avisoPendente(m,id);
    if(m)ligarBotaoExcluir(m,id);
    if(m)mostrarAutor(m,id);
   },40);
  };
 }
}catch(e){console.log('nao foi possivel proteger o modal:',e.message)}


/* ---------- cadastro de conta ---------- */
function abrirCadastro(){
 fecharLogin();
 const bg=document.createElement('div');
 bg.id='telaLogin';
 bg.innerHTML=
  '<div class="lg-card">'+
   '<h3>Criar conta</h3>'+
   '<p class="lg-sub">Depois de criar, pe\u00e7a ao administrador para liberar seu acesso.</p>'+
   '<label for="cadNome">Nome completo</label>'+
   '<input id="cadNome" type="text">'+
   '<label for="cadEmail">E-mail</label>'+
   '<input id="cadEmail" type="email" autocomplete="username" spellcheck="false">'+
   '<label for="cadSenha">Senha (m\u00ednimo 6 caracteres)</label>'+
   '<input id="cadSenha" type="password" autocomplete="new-password">'+
   '<div id="cadErro" class="lg-erro"></div>'+
   '<div class="lg-acoes">'+
    '<button type="button" class="btn lg-visitante" id="cadVoltar">Voltar</button>'+
    '<button type="button" class="btn primary" id="cadOk">Criar conta</button>'+
   '</div>'+
  '</div>';
 document.body.appendChild(bg);
 document.getElementById('cadVoltar').onclick=function(){bg.remove();entrarNuvem()};
 document.getElementById('cadOk').onclick=fazerCadastro;
 bg.addEventListener('keydown',function(ev){if(ev.key==='Enter')fazerCadastro()});
 setTimeout(function(){document.getElementById('cadNome').focus()},60);
}

async function fazerCadastro(){
 const no=document.getElementById('cadNome'),
       em=document.getElementById('cadEmail'),
       se=document.getElementById('cadSenha'),
       er=document.getElementById('cadErro'),
       bt=document.getElementById('cadOk');
 if(!no.value.trim()){er.textContent='Informe seu nome.';no.focus();return}
 if(!em.value.trim()){er.textContent='Informe o e-mail.';em.focus();return}
 if(se.value.length<6){er.textContent='A senha precisa ter ao menos 6 caracteres.';se.focus();return}
 er.textContent='';bt.disabled=true;bt.textContent='Criando...';
 const r=await sb.auth.signUp({
  email:em.value.trim(),
  password:se.value,
  options:{data:{nome:no.value.trim()}}
 });
 if(r.error){
  er.textContent=r.error.message;
  bt.disabled=false;bt.textContent='Criar conta';
  return;
 }
 document.getElementById('telaLogin').remove();
 toast('Conta criada! Aguarde a libera\u00e7\u00e3o do administrador.');
 try{sessionStorage.setItem('jaViuLogin','1')}catch(e){}
}

/* ---------- painel de configuracoes ---------- */
const PAPEIS=['admin','secretario','secretario_congr','departamento','leitor'];
function papeisDisponiveis(){return ehSistema()?['sistema'].concat(PAPEIS):PAPEIS}
const SETORES=['','Sede','Setor 1','Setor 2','Setor 3','Setor 4','Setor 5'];

function listaCongregacoes(){
 const fora=[''];
 CONGREGACOES.forEach(function(c){if(fora.indexOf(c.nome)<0)fora.push(c.nome)});
 if(fora.length>1)return fora;
 const sel=document.getElementById('locationFilter');
 if(!sel)return fora;
 for(let i=0;i<sel.options.length;i++){
  const v=sel.options[i].value;
  if(v&&fora.indexOf(v)<0)fora.push(v);
 }
 return fora;
}

function opcoesSetor(papel,atual){
 atual=atual||'';
 let vazio='\u2013 todos do campo';
 if(papel==='secretario')vazio='\u2013 selecione o setor';
 if(papel==='secretario_congr')vazio='\u2013 selecione o setor';
 let html='<option value=""'+(atual===''?' selected':'')+'>'+vazio+'</option>';
 SETORES.forEach(function(x){
  if(!x)return;
  html+='<option value="'+x+'"'+(atual===x?' selected':'')+'>'+x+'</option>';
 });
 return html;
}

function opcoesCongr(papel,setor,atual){
 atual=atual||'';
 const todas=CONGREGACOES.map(function(c){return c.nome});
 let lista, vazio;
 if(papel==='admin'){
  lista=todas;
  vazio='\u2013 todas do campo';
 }else if(!setor){
  lista=[];
  vazio='\u2013 selecione o setor primeiro';
 }else if(papel==='secretario_congr'){
  lista=CONGREGACOES.filter(function(c){return c.setor===setor})
                    .map(function(c){return c.nome});
  vazio='\u2013 selecione a congrega\u00e7\u00e3o (obrigat\u00f3rio)';
 }else{
  lista=CONGREGACOES.filter(function(c){return c.setor===setor})
                    .map(function(c){return c.nome});
  vazio='\u2013 todas do setor';
 }
 const unica=(!atual&&papel!=='admin'&&lista.length===1)?lista[0]:null;
 let html='<option value=""'+((atual===''&&!unica)?' selected':'')+'>'+vazio+'</option>';
 lista.forEach(function(n){
  const marcado=(n===atual)||(n===unica);
  html+='<option value="'+n+'"'+(marcado?' selected':'')+'>'+n+'</option>';
 });
 if(atual&&lista.indexOf(atual)<0){
  html+='<option value="'+atual+'" selected>'+atual+' (fora do setor)</option>';
 }
 return html;
}

function rotuloPapel(x){
 if(x==='departamento')return 'Departamento';
 if(x==='sistema')return 'Administrador do sistema';
 if(x==='admin')return 'Secretaria Geral';
 if(x==='secretario')return 'Secret\u00e1rio de Setor';
 if(x==='secretario_congr')return 'Secret\u00e1rio de Congrega\u00e7\u00e3o';
 return 'Leitor';
}

function abrirConfig(){
 if(!ehSecretaria()){aviso('Acesso restrito \u00e0 Secretaria Geral');return}
 aviso('Abrindo os acessos da equipe na Secretaria...');
 setTimeout(function(){location.href='index.html?painel=acessos'},900);
}


async function carregarListaPerfis(){
 const box=document.getElementById('cfLista');
 if(!box)return;
 const r=await sb.from('perfis').select('user_id,nome,email,papel,setor').order('nome');
 if(r.error){box.textContent='Erro ao carregar: '+r.error.message;return}
 if(!ehSistema())r.data=(r.data||[]).filter(function(p){return p.papel!=='sistema'});
 if(!r.data.length){box.textContent='Nenhum perfil encontrado.';return}
 box.innerHTML='';
 r.data.forEach(function(p){
  const li=document.createElement('div');
  li.className='cf-item';
  const opP=papeisDisponiveis().map(function(x){
   return '<option value="'+x+'"'+(p.papel===x?' selected':'')+'>'+rotuloPapel(x)+'</option>';
  }).join('');
  const opS=opcoesSetor(p.papel,p.setor);
  const opC=opcoesCongr(p.papel,p.setor,p.congregacao);
  li.innerHTML=
   '<div class="cf-quem"><input class="cf-nome" type="text" value="'+(p.nome||'').replace(/"/g,'&quot;')+'" placeholder="Nome completo">'+
   '<span>'+(p.email||'')+'</span></div>'+
   '<select class="cf-papel">'+opP+'</select>'+
   '<select class="cf-setor">'+opS+'</select>'+
   '<select class="cf-congr">'+opC+'</select>'+
   '<button type="button" class="chip cf-salvar">Salvar</button>';
  const selPap=li.querySelector('.cf-papel'),
        selSet=li.querySelector('.cf-setor'),
        selCon=li.querySelector('.cf-congr');
  selSet.addEventListener('change',function(){
   selCon.innerHTML=opcoesCongr(selPap.value,selSet.value,selCon.value);
  });
  selPap.addEventListener('change',function(){
   const ehAdmin=(selPap.value==='admin');
   const set=ehAdmin?'':selSet.value;
   const con=ehAdmin?'':selCon.value;
   selSet.innerHTML=opcoesSetor(selPap.value,set);
   selCon.innerHTML=opcoesCongr(selPap.value,set,con);
   if(ehAdmin){selSet.value='';selCon.value=''}
  });
  li.querySelector('.cf-salvar').onclick=async function(ev){
   const bt=ev.currentTarget;
   const papel=li.querySelector('.cf-papel').value;
   const setor=li.querySelector('.cf-setor').value||null;
   const congregacao=li.querySelector('.cf-congr').value||null;
   const nome=li.querySelector('.cf-nome').value.trim()||null;
   if(papel==='secretario_congr'&&!congregacao){
    toast('Secret\u00e1rio de Congrega\u00e7\u00e3o precisa de uma congrega\u00e7\u00e3o definida.');
    return;
   }
   if(papel==='secretario'&&!setor){
    toast('Secret\u00e1rio de Setor precisa de um setor definido.');
    return;
   }
   bt.disabled=true;bt.textContent='...';
   const u=await sb.from('perfis').update({nome:nome,papel:papel,setor:setor,congregacao:congregacao}).eq('user_id',p.user_id);
   bt.disabled=false;bt.textContent='Salvar';
   if(u.error){toast('Erro: '+u.error.message);return}
   toast('Acesso atualizado');
   if(p.user_id===usuario.id){await carregarPerfil();atualizarBarraLogin()}
  };
  box.appendChild(li);
 });
}


/* ---------- congregacoes oficiais ---------- */
async function carregarCongregacoes(){
 if(!sb)return;
 const r=await sb.from('congregacoes').select('nome,setor,ordem').order('setor').order('ordem');
 if(r.error){console.log('congregacoes:',r.error.message);return}
 CONGREGACOES=r.data||[];
}

function congregacoesDoSetor(setor){
 if(!setor)return CONGREGACOES.map(function(c){return c.nome});
 const f=CONGREGACOES.filter(function(c){return c.setor===setor});
 return (f.length?f:CONGREGACOES).map(function(c){return c.nome});
}

function injetarFiltroCongregacoes(){
 const sel=document.getElementById('locationFilter');
 if(!sel||!CONGREGACOES.length)return;
 const atual=sel.value;
 if(!_rotuloTodas&&sel.options.length)_rotuloTodas=sel.options[0].textContent;
 const oficiais=CONGREGACOES.map(function(c){return c.nome});
 let html='<option value="">'+(_rotuloTodas||'Todas as congrega\u00e7\u00f5es')+'</option>';
 let grupo=null;
 CONGREGACOES.forEach(function(c){
  if(c.setor!==grupo){
   if(grupo!==null)html+='</optgroup>';
   html+='<optgroup label="'+c.setor+'">';
   grupo=c.setor;
  }
  html+='<option value="'+c.nome+'">'+c.nome+'</option>';
 });
 if(grupo!==null)html+='</optgroup>';
 sel.innerHTML=html;
 sel.value=atual;
 if(sel.value!==atual)sel.value='';
 conferirDivergentes(oficiais);
}

function conferirDivergentes(oficiais){
 if(_jaConferiu)return;
 const fora=[];
 events.forEach(function(e){
  if(e.location&&oficiais.indexOf(e.location)<0&&fora.indexOf(e.location)<0)fora.push(e.location);
 });
 if(!fora.length){_jaConferiu=true;return}
 if(!ehSecretaria())return;
 _jaConferiu=true;
 console.log('Congregacoes fora da lista oficial:',fora);
 toast(fora.length+' congrega\u00e7\u00e3o(\u00f5es) em eventos antigos n\u00e3o est\u00e3o na lista oficial: '+fora.join(', '));
}

function ligarInjecaoNoRender(){
 try{
  if(typeof render!=='function')return;
  const _r=render;
  render=function(){
   _r.apply(null,arguments);
   injetarFiltroCongregacoes();
   ligarLogoPortal();
   ajustarTitulo();
   ligarTituloMes();
   corrigirFaixaMes();
   sincronizarAno();
   ajustarFiltroMes();
   setTimeout(alinharGrade,0);
   limparTextos();
   marcarPendentesNaTela();
   garantirAmbito();
   aplicarClasseAmbito();
   aplicarTagsDepto();
   montarLegendaDepto();
   if(typeof montarTodosChips==='function')montarTodosChips();
   if(typeof montarChipsSetor==='function')montarChipsSetor();
   ajustarChipsCongr();
  };
 }catch(e){console.log('nao foi possivel ligar no render:',e.message)}
}

function prepararCongregacaoModal(m){
 if(!CONGREGACOES.length)return;
 const campo=acharCampoCongregacao(m);
 const cSetor=acharCampoSetor(m);
 if(!_avisouCampos){
  _avisouCampos=true;
  console.log('[nuvem] campo congregacao:',campo?(campo.id||campo.tagName+'/'+campo.name):'NAO ENCONTRADO',
              '| campo setor:',cSetor?(cSetor.id||cSetor.tagName):'NAO ENCONTRADO');
 }
 if(!campo)return;

 function permitidas(setor){
  if(!setor)return [];
  const f=CONGREGACOES.filter(function(c){return c.setor===setor})
                      .map(function(c){return c.nome});
  return f;
 }

 function atualizar(){
  if(campo.getAttribute('data-travado')==='1')return;
  const setor=cSetor?cSetor.value:'';
  const lista=permitidas(setor);
  let atual=campo.value;
  const conhecida=CONGREGACOES.some(function(c){return c.nome===atual});
  if(atual&&setor&&conhecida&&lista.indexOf(atual)<0){atual='';campo.value=''}
  if(campo.tagName==='SELECT'){
   const legado=(atual&&!conhecida)?atual:null;
   let html='<option value="">'+(setor?'Escolha a congrega\u00e7\u00e3o':'Escolha o setor primeiro')+'</option>';
   lista.forEach(function(n){html+='<option value="'+n+'">'+n+'</option>'});
   if(legado)html+='<option value="'+legado+'">'+legado+'</option>';
   if(campo.innerHTML!==html){
    campo.innerHTML=html;
    const alvo=atual||((lista.length===1)?lista[0]:'');
    campo.value=alvo;
   }
  }else{
   let dl=document.getElementById('listaCongr');
   if(!dl){dl=document.createElement('datalist');dl.id='listaCongr';document.body.appendChild(dl)}
   const html=lista.map(function(n){return '<option value="'+n+'">'}).join('');
   if(dl.innerHTML!==html)dl.innerHTML=html;
   campo.setAttribute('list','listaCongr');
   if(!campo.value&&lista.length===1)campo.value=lista[0];
  }
 }

 atualizar();
 setTimeout(atualizar,200);

 if(campo.getAttribute('data-travado')==='1')return;
 if(campo.tagName==='SELECT'&&!campo._vigia){
  campo._vigia=new MutationObserver(function(){
   clearTimeout(campo._tm);
   campo._tm=setTimeout(atualizar,20);
  });
  campo._vigia.observe(campo,{childList:true});
 }
 if(cSetor&&!cSetor._ligadoCongr){
  cSetor._ligadoCongr=true;
  cSetor.addEventListener('change',atualizar);
  cSetor.addEventListener('input',atualizar);
 }
}


/* ---------- trocar a propria senha ---------- */
function abrirTrocaSenha(){
 if(!sb||!usuario){toast('Entre para trocar a senha');return}
 if(document.getElementById('telaSenha'))return;
 const bg=document.createElement('div');
 bg.id='telaSenha';
 bg.innerHTML=
  '<div class="lg-card">'+
   '<h3>Trocar minha senha</h3>'+
   '<p class="lg-sub">'+usuario.email+'</p>'+
   '<label for="snNova">Nova senha (m\u00ednimo 6 caracteres)</label>'+
   '<input id="snNova" type="password" autocomplete="new-password">'+
   '<label for="snRepete">Repita a nova senha</label>'+
   '<input id="snRepete" type="password" autocomplete="new-password">'+
   '<div id="snErro" class="lg-erro"></div>'+
   '<div class="lg-acoes">'+
    '<button type="button" class="btn lg-visitante" id="snCancelar">Cancelar</button>'+
    '<button type="button" class="btn primary" id="snOk">Salvar senha</button>'+
   '</div>'+
  '</div>';
 document.body.appendChild(bg);
 document.getElementById('snCancelar').onclick=function(){bg.remove()};
 document.getElementById('snOk').onclick=salvarSenha;
 bg.addEventListener('keydown',function(ev){
  if(ev.key==='Enter')salvarSenha();
  if(ev.key==='Escape')bg.remove();
 });
 setTimeout(function(){document.getElementById('snNova').focus()},60);
}

async function salvarSenha(){
 const a=document.getElementById('snNova'),
       b=document.getElementById('snRepete'),
       er=document.getElementById('snErro'),
       bt=document.getElementById('snOk');
 if(a.value.length<6){er.textContent='A senha precisa ter ao menos 6 caracteres.';a.focus();return}
 if(a.value!==b.value){er.textContent='As duas senhas n\u00e3o s\u00e3o iguais.';b.value='';b.focus();return}
 er.textContent='';bt.disabled=true;bt.textContent='Salvando...';
 const r=await sb.auth.updateUser({password:a.value});
 if(r.error){
  er.textContent=r.error.message;
  bt.disabled=false;bt.textContent='Salvar senha';
  return;
 }
 document.getElementById('telaSenha').remove();
 toast('Senha alterada com sucesso!');
}


/* ---------- cartaz de divulgacao ---------- */
const CARTAZ_MAX = 8 * 1024 * 1024;

function urlCartaz(caminho){
 if(!sb||!caminho)return '';
 const r=sb.storage.from('cartazes').getPublicUrl(caminho);
 return (r&&r.data)?r.data.publicUrl:'';
}

function nomeSeguro(nome){
 const p=nome.lastIndexOf('.');
 const ext=(p>0?nome.slice(p+1):'bin').toLowerCase().replace(/[^a-z0-9]/g,'');
 const base=(p>0?nome.slice(0,p):nome)
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40) || 'cartaz';
 return Date.now()+'-'+Math.random().toString(36).slice(2,7)+'-'+base+'.'+ext;
}

function prepararCartaz(m,id){
 const antigo=document.getElementById('cartazBox');
 if(antigo)antigo.remove();
 if(!sb)return;

 const ev=id?events.filter(function(e){return String(e.id)===String(id)})[0]:null;
 const atual=(ev&&ev.cartaz)?ev.cartaz:null;
 const podeEditar=!!usuario&&!(m.querySelector('input[disabled]'));

 const box=document.createElement('div');
 box.id='cartazBox';
 box.className='field';
 let html='<label>Cartaz de divulga\u00e7\u00e3o</label>';
 if(atual){
  const u=urlCartaz(atual.caminho);
  const ehImg=/^image\//.test(atual.tipo||'');
  html+='<div class="cz-atual">';
  html+='<a class="cz-mini" href="'+u+'" target="_blank" rel="noopener" title="Abrir em tamanho real">';
  if(ehImg)html+='<img src="'+u+'" alt="Cartaz">';
  else html+='<canvas id="czCanvas"></canvas><span class="cz-carregando">PDF</span>';
  html+='</a>';
  html+='<div class="cz-info"><span>'+(atual.nome||'arquivo')+'</span>'+
        '<a class="cz-abrir" href="'+u+'" target="_blank" rel="noopener">Abrir em nova aba</a>';
  if(podeEditar)html+='<button type="button" id="czRemover">Remover</button>';
  html+='</div></div>';
 }
 if(podeEditar){
  html+='<input type="file" id="czArquivo" accept="application/pdf,image/jpeg,image/png">';
  html+='<div class="cz-dica">PDF, JPG ou PNG \u2013 at\u00e9 8 MB. Clique em Salvar para anexar.</div>';
 }else if(!atual){
  html+='<div class="cz-dica">Nenhum cartaz anexado.</div>';
 }
 box.innerHTML=html;

 const destino=m.querySelector('.form-grid')||m.querySelector('form')||m.querySelector('.modal')||m;
 destino.appendChild(box);

 if(atual&&!/^image\//.test(atual.tipo||'')){
  const cv=document.getElementById('czCanvas');
  if(cv)miniaturaPdf(urlCartaz(atual.caminho),cv);
 }

 const inp=document.getElementById('czArquivo');
 if(inp)inp.addEventListener('change',function(){enviarCartaz(inp,id)});
 const rm=document.getElementById('czRemover');
 if(rm)rm.addEventListener('click',function(){
  _cartazPendente={alvo:id,remover:true};
  toast('Cartaz ser\u00e1 removido ao salvar o evento.');
  rm.disabled=true;
 });
}

function carregarPdfJs(){
 return new Promise(function(ok){
  if(window.pdfjsLib){ok(true);return}
  const s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  s.onload=function(){
   if(window.pdfjsLib){
    window.pdfjsLib.GlobalWorkerOptions.workerSrc=
     'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
   }
   ok(!!window.pdfjsLib);
  };
  s.onerror=function(){ok(false)};
  document.head.appendChild(s);
 });
}

async function miniaturaPdf(url,canvas){
 const aviso=canvas.parentElement?canvas.parentElement.querySelector('.cz-carregando'):null;
 try{
  const pronto=await carregarPdfJs();
  if(!pronto)throw new Error('pdf.js indisponivel');
  const pdf=await window.pdfjsLib.getDocument(url).promise;
  const pg=await pdf.getPage(1);
  const v1=pg.getViewport({scale:1});
  const esc=Math.min(150/v1.width,200/v1.height);
  const vp=pg.getViewport({scale:esc});
  canvas.width=Math.round(vp.width);
  canvas.height=Math.round(vp.height);
  await pg.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;
  canvas.classList.add('pronto');
  if(aviso)aviso.remove();
 }catch(e){
  console.log('miniatura do PDF:',e.message);
  if(aviso)aviso.textContent='\ud83d\udcc4 PDF';
 }
}

async function enviarCartaz(inp,id){
 const f=inp.files&&inp.files[0];
 if(!f)return;
 if(f.size>CARTAZ_MAX){toast('Arquivo muito grande (limite 8 MB).');inp.value='';return}
 const ok=['application/pdf','image/jpeg','image/png'];
 if(ok.indexOf(f.type)<0){toast('Use PDF, JPG ou PNG.');inp.value='';return}
 inp.disabled=true;
 toast('Enviando cartaz...');
 const caminho=nomeSeguro(f.name);
 const r=await sb.storage.from('cartazes').upload(caminho,f,{contentType:f.type});
 inp.disabled=false;
 if(r.error){toast('Falha ao enviar: '+r.error.message);inp.value='';return}
 _cartazPendente={alvo:id,caminho:caminho,nome:f.name,tipo:f.type};
 toast('Cartaz enviado. Clique em Salvar para anexar ao evento.');
}

function aplicarCartazPendente(){
 if(!_cartazPendente)return;
 let idx=-1;
 if(_cartazPendente.alvo){
  for(let i=0;i<events.length;i++){
   if(String(events[i].id)===String(_cartazPendente.alvo)){idx=i;break}
  }
 }else{
  for(let i=events.length-1;i>=0;i--){
   if(!(String(events[i].id) in ultimoEstado)){idx=i;break}
  }
 }
 if(idx<0)return;
 if(_cartazPendente.remover)delete events[idx].cartaz;
 else events[idx].cartaz={caminho:_cartazPendente.caminho,nome:_cartazPendente.nome,tipo:_cartazPendente.tipo};
 _cartazPendente=null;
 gravarLocal();
}


/* ---------- enxugar o formulario ---------- */
const CAMPOS_OCULTOS=/recorr|repet|respons/i;

function ocultarCampos(m){
 if(!m)return;
 const labels=m.querySelectorAll('label');
 for(let i=0;i<labels.length;i++){
  const lb=labels[i];
  if(!CAMPOS_OCULTOS.test(lb.textContent||''))continue;
  const cx=(lb.closest?lb.closest('.field'):null)||lb.parentElement;
  if(cx&&cx.id!=='cartazBox')cx.style.display='none';
 }
}


/* ---------- seletor de ano ---------- */
function acharSetas(){
 const bts=document.querySelectorAll('.nav button,.toolbar button,.topbar button,header button,button');
 let prev=null,next=null;
 for(let i=0;i<bts.length;i++){
  const t=(bts[i].textContent||'').trim();
  if(!prev&&(t==='\u2039'||t==='<'||t==='\u25c0'||t==='\u2190'))prev=bts[i];
  if(!next&&(t==='\u203a'||t==='>'||t==='\u25b6'||t==='\u2192'))next=bts[i];
 }
 return {prev:prev,next:next};
}

function tituloAgenda(){
 return document.querySelector('.calendar-head h2')
     || document.querySelector('.head h2')
     || document.querySelector('h2');
}

function ajustarTitulo(){
 const h=tituloAgenda();
 if(!h)return;
 if(document.querySelector('.cad-livro')){const a=(h.textContent||'').match(/\b\d{4}\b/);if(a)_anoLido=parseInt(a[0],10);return}
 const t=(h.textContent||'').trim();
 const anos=t.match(/\b\d{4}\b/g);
 if(anos&&anos.length===1)_anoLido=parseInt(anos[0],10);
 const digitos=(t.match(/\d/g)||[]).length;
 if(!anos||anos.length!==1||digitos!==4)return;
 const limpo=t.replace(/\s*\bde\b\s*\d{4}/i,'').replace(/\s*\b\d{4}\b/,'').trim();
 if(limpo&&limpo!==t)h.textContent=limpo;
}

function anoVisivel(){
 const h=tituloAgenda();
 const m=h?(h.textContent||'').match(/\b\d{4}\b/):null;
 if(m)return parseInt(m[0],10);
 if(_anoLido!==null)return _anoLido;
 return new Date().getFullYear();
}

function irParaAno(alvo){
 const s=acharSetas();
 if(!s.prev||!s.next){toast('N\u00e3o encontrei as setas de navega\u00e7\u00e3o');return}
 let guarda=0;
 while(anoVisivel()!==alvo&&guarda<500){
  (anoVisivel()<alvo?s.next:s.prev).click();
  guarda++;
 }
 sincronizarAno();
}

function montarSeletorAno(){
 if(document.getElementById('anoFiltro'))return;
 const s=acharSetas();
 const ancora=s.next;
 if(!ancora||!ancora.parentElement)return;
 const sel=document.createElement('select');
 sel.id='anoFiltro';
 sel.className='select';
 sel.title='Ir para o ano';
 const base=new Date().getFullYear();
 let html='';
 for(let a=base-3;a<=base+5;a++)html+='<option value="'+a+'">'+a+'</option>';
 sel.innerHTML=html;
 sel.value=String(anoVisivel());
 sel.addEventListener('change',function(){irParaAno(parseInt(sel.value,10))});
 ancora.parentElement.insertBefore(sel,ancora.nextSibling);
}

function sincronizarAno(){
 const sel=document.getElementById('anoFiltro');
 if(!sel)return;
 const a=String(anoVisivel());
 let tem=false;
 for(let i=0;i<sel.options.length;i++)if(sel.options[i].value===a)tem=true;
 if(!tem){
  const o=document.createElement('option');
  o.value=a;o.textContent=a;
  sel.appendChild(o);
 }
 if(sel.value!==a)sel.value=a;
}


/* ---------- alinhar a faixa dos dias com a grade ---------- */
const DIAS_SEM=['Dom','Seg','Ter','Qua','Qui','Sex','Sab','S\u00e1b'];

function acharFaixaDias(){
 const alvos=document.querySelectorAll('div,span,th,b,strong');
 for(let i=0;i<alvos.length;i++){
  const t=(alvos[i].textContent||'').trim();
  if(DIAS_SEM.indexOf(t)>=0&&!alvos[i].children.length){
   const p=alvos[i].parentElement;
   if(p&&p.children.length>=7)return p;
  }
 }
 return document.querySelector('.month-head')||document.querySelector('.week-head');
}

function acharGradeMes(){
 const g=document.querySelector('.month-grid');
 if(g)return g;
 const c=document.querySelector('.month-cell');
 if(c&&c.parentElement)return c.parentElement;
 return null;
}

function alinharGrade(){
 const g=acharGradeMes(), h=acharFaixaDias();
 if(!g||!h||g===h)return;
 const cs=getComputedStyle(g);
 if(cs.display.indexOf('grid')<0)return;
 const barra=Math.max(0,g.offsetWidth-g.clientWidth);
 h.style.boxSizing='border-box';
 h.style.display='grid';
 h.style.gridTemplateColumns=cs.gridTemplateColumns;
 h.style.columnGap=cs.columnGap;
 h.style.marginLeft=cs.marginLeft;
 h.style.marginRight=cs.marginRight;
 h.style.paddingLeft=cs.paddingLeft;
 h.style.paddingRight=(parseFloat(cs.paddingRight||0)+barra)+'px';
 h.style.width=g.offsetWidth+'px';
 if(!_alinhouLog){
  _alinhouLog=true;
  console.log('[nuvem] faixa:',h.className||h.tagName,'| grade:',g.className||g.tagName,
              '| colunas:',cs.gridTemplateColumns,'| barra:',barra+'px');
 }
}

window.addEventListener('resize',function(){
 clearTimeout(window._tmAlinha);
 window._tmAlinha=setTimeout(alinharGrade,120);
});


/* ---------- remover textos dispensaveis ---------- */
const TEXTOS_REMOVER=[/Organize os eventos/i];

function limparTextos(){
 const alvos=document.querySelectorAll('p,span,small,div,h4,h5');
 for(let i=0;i<alvos.length;i++){
  const el=alvos[i];
  if(el.children.length)continue;
  const t=(el.textContent||'').trim();
  if(!t)continue;
  for(let j=0;j<TEXTOS_REMOVER.length;j++){
   if(TEXTOS_REMOVER[j].test(t)){el.style.display='none';break}
  }
 }
}


/* ---------- aprovacao de eventos ---------- */
async function contarPendentes(avisar){
 if(!sb||!ehSecretaria())return;
 const r=await sb.from('eventos').select('id,dados,criado_por,recusa').eq('aprovado',false);
 if(r.error){_erroPendentes=r.error.message;console.log('pendentes:',r.error.message);return}
 _erroPendentes=null;
 _pendentes=r.data||[];
 const tot=await sb.from('eventos').select('id,dados,aprovado,criado_por,recusa');
 _servidor=tot.error?[]:(tot.data||[]);
 const novos=_pendentes.filter(function(x){return !x.recusa});
 const marca=document.getElementById('blQtd');
 if(marca)marca.textContent=novos.length?String(novos.length):'';
 const bt=marca?marca.parentElement:null;
 if(bt)bt.classList.toggle('tem',novos.length>0);
 if(avisar&&novos.length)aviso(novos.length+' evento(s) aguardando sua aprova\u00e7\u00e3o.','info');
}

async function abrirAprovacoes(){
 if(!ehSecretaria()){toast('Acesso restrito \u00e0 Secretaria Geral');return}
 if(document.getElementById('telaAprov'))return;
 const bg=document.createElement('div');
 bg.id='telaAprov';
 bg.innerHTML=
  '<div class="cf-card">'+
   '<div class="cf-topo"><h3>Eventos aguardando aprova\u00e7\u00e3o</h3>'+
   '<button type="button" class="chip" id="apFechar">Fechar</button></div>'+
   '<div id="apLista" class="cf-lista">Carregando...</div>'+
   '<p class="cf-nota">Eventos criados por secret\u00e1rios ficam vis\u00edveis apenas para o autor e para a '+
   'Secretaria Geral at\u00e9 serem aprovados. <b>Recusar</b> devolve o evento ao autor com o motivo; '+
   '<b>Excluir</b> apaga definitivamente.</p>'+
  '</div>';
 document.body.appendChild(bg);
 document.getElementById('apFechar').onclick=function(){bg.remove()};
 await contarPendentes(false);
 await listarPendentes();
}

async function listarPendentes(){
 const box=document.getElementById('apLista');
 if(!box)return;
 if(!_pendentes.length){box.textContent='Nenhum evento pendente.';return}
 const nomes={};
 const rp=await sb.from('perfis').select('user_id,nome,email');
 if(!rp.error&&rp.data)rp.data.forEach(function(p){
  nomes[p.user_id]=p.nome||p.email;
  _nomesPerfis[p.user_id]=p.nome||p.email;
 });
 box.innerHTML='';
 _pendentes.forEach(function(row){
  const d=row.dados||{};
  const li=document.createElement('div');
  li.className='cf-item ap-item'+(row.recusa?' ap-recusado':'');
  const quando=(d.date||'')+(d.time?' \u00e0s '+d.time:'');
  const onde=[d.setor,d.location].filter(Boolean).join(' \u2013 ');
  let info='<div class="cf-quem"><b>'+(d.title||'(sem t\u00edtulo)')+'</b>'+
   '<span>'+quando+(onde?' | '+onde:'')+'</span>'+
   '<span>por '+(nomes[row.criado_por]||'desconhecido')+'</span>';
  if(row.recusa)info+='<span class="ap-motivo">Recusado: '+row.recusa+'</span>';
  info+='</div>';
  li.innerHTML=info+
   '<button type="button" class="chip nt-abrir" data-id="'+row.id+'">Abrir</button>'+
   '<button type="button" class="chip ap-ok">Aprovar</button>'+
   (row.recusa?'':'<button type="button" class="chip ap-no">Recusar</button>')+
   '<button type="button" class="chip ap-del">Excluir</button>';

  li.querySelector('.nt-abrir').onclick=function(){
   const bg=document.getElementById('telaAprov');
   if(bg)bg.remove();
   if(typeof openModal==='function')openModal(row.id);
  };
  li.querySelector('.ap-ok').onclick=async function(ev){
   ev.currentTarget.disabled=true;
   if(!await aprovarEvento(row.id)){ev.currentTarget.disabled=false;return}
   await listarPendentes();
  };

  const bno=li.querySelector('.ap-no');
  if(bno)bno.onclick=function(){abrirMotivo(li,row)};

  li.querySelector('.ap-del').onclick=async function(ev){
   if(!confirm('Excluir definitivamente "'+(d.title||'evento')+'"?'))return;
   ev.currentTarget.disabled=true;
   const u=await sb.from('eventos').delete().eq('id',row.id);
   if(u.error){aviso('Erro: '+u.error.message);ev.currentTarget.disabled=false;return}
   aviso('Evento exclu\u00eddo.');
   await contarPendentes(false);await listarPendentes();await baixarNuvem();
  };
  box.appendChild(li);
 });
}

function abrirMotivo(li,row){
 if(li.querySelector('.ap-forma'))return;
 const f=document.createElement('div');
 f.className='ap-forma';
 f.innerHTML=
  '<label>Motivo da recusa (o autor vai ler esta mensagem)</label>'+
  '<textarea rows="2" placeholder="Ex.: conflito de data com o congresso do campo"></textarea>'+
  '<div class="ap-forma-bts">'+
   '<button type="button" class="chip ap-cancelar">Cancelar</button>'+
   '<button type="button" class="chip ap-confirmar">Confirmar recusa</button>'+
  '</div>';
 li.appendChild(f);
 const ta=f.querySelector('textarea');
 ta.focus();
 f.querySelector('.ap-cancelar').onclick=function(){f.remove()};
 f.querySelector('.ap-confirmar').onclick=async function(ev){
  const motivo=ta.value.trim();
  if(!motivo){aviso('Descreva o motivo da recusa.');ta.focus();return}
  ev.currentTarget.disabled=true;
  if(!await recusarEvento(row.id,motivo)){ev.currentTarget.disabled=false;return}
  await listarPendentes();
 };
}

function avisoPendente(m,id){
 const antigo=document.getElementById('apAviso');
 if(antigo)antigo.remove();
 if(!id)return;
 const rec=recusas[String(id)];
 const pend=estaPendente(id);
 if(!rec&&!pend)return;
 const d=document.createElement('div');
 d.id='apAviso';
 if(rec){
  d.className='recusado';
  d.textContent='Recusado pela Secretaria Geral: '+rec+
   ' \u2014 corrija o evento e salve para envi\u00e1-lo novamente.';
 }else{
  const souAutor=(usuario&&donos[String(id)]===usuario.id);
  if(ehSecretaria())
   d.textContent='Este evento aguarda aprova\u00e7\u00e3o.';
  else if(souAutor)
   d.textContent='Aguardando aprova\u00e7\u00e3o da Secretaria Geral. '+
    'J\u00e1 aparece na agenda dos demais como proposta.';
  else{
   // v133: diz quem propos, conforme o ambito do evento
   const evP=events.filter(function(e){return String(e.id)===String(id)})[0]||{};
   const amb=evP.scope||'Setor';
   let quem;
   if(amb==='Campo'&&evP.departamento)quem='pelo departamento '+evP.departamento;
   else if(amb==='Campo')quem='para todo o campo';
   else if(amb==='Setor')quem=evP.setor?('pelo '+evP.setor):'por outro setor';
   else quem=evP.location?('pela congrega\u00e7\u00e3o '+evP.location):'por outra congrega\u00e7\u00e3o';
   d.textContent='Evento proposto '+quem+', aguardando aprova\u00e7\u00e3o '+
    'da Secretaria Geral. Considere a data ocupada, mas ela ainda pode mudar.';
  }
 }
 const alvo=m.querySelector('.form-grid')||m;
 alvo.insertBefore(d,alvo.firstChild);
 if(pend&&!rec)botoesModeracao(d,id);
 if(rec&&ehSecretaria())botoesModeracao(d,id);
 if(rec)acoesAutorRecusado(d,id);
}


/* ---------- registro de autoria ---------- */
function marcarAutor(){
 if(!usuario)return;
 if(ehSistema())return;
 const quem=(perfil&&perfil.nome)?perfil.nome:usuario.email;
 const funcao=(perfil&&perfil.papel)?rotuloPapel(perfil.papel):'';
 let mudou=false;
 for(let i=0;i<events.length;i++){
  const e=events[i];
  if(e.autor)continue;
  const k=String(e.id);
  const dono=donos[k];
  const meu=(dono===usuario.id);
  const novoAqui=(dono===undefined&&!(k in ultimoEstado));
  if(!meu&&!novoAqui)continue;
  e.autor=quem;
  if(funcao)e.autorFuncao=funcao;
  if(!e.autorEm)e.autorEm=new Date().toISOString();
  mudou=true;
 }
 if(mudou)gravarLocal();
}

function mostrarAutor(m,id){
 const antigo=document.getElementById('czAutor');
 if(antigo)antigo.remove();
 if(!id)return;
 const ev=events.filter(function(e){return String(e.id)===String(id)})[0];
 if(!ev)return;
 const dono=donos[String(id)];
 let quem=ev.autor||'';
 if(!quem&&_nomesPerfis&&dono)quem=_nomesPerfis[dono]||'';
 if(!quem&&usuario&&dono===usuario.id)quem=(perfil&&perfil.nome)?perfil.nome:usuario.email;
 if(!quem)quem='n\u00e3o registrado';
 let txt='Criado por '+quem;
 if(ev.autorFuncao)txt+=' \u2013 '+ev.autorFuncao;
 if(ev.autorEm){
  const d=new Date(ev.autorEm);
  if(!isNaN(d)){
   txt+=' \u00b7 '+d.toLocaleDateString('pt-BR')+
        ' \u00e0s '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  }
 }
 const el=document.createElement('div');
 el.id='czAutor';
 el.textContent=txt;
 const alvo=m.querySelector('.form-grid')||m;
 alvo.appendChild(el);
}


/* ---------- avisos que dao tempo de ler ---------- */
function caixaAvisos(){
 let c=document.getElementById('avisos');
 if(!c){
  c=document.createElement('div');
  c.id='avisos';
  document.body.appendChild(c);
 }
 return c;
}

function aviso(msg,tipo){
 try{console.log('[aviso]',new Date().toLocaleTimeString('pt-BR'),msg)}catch(e){}
 const c=caixaAvisos();
 const el=document.createElement('div');
 el.className='av-item'+(tipo?' av-'+tipo:'');
 el.innerHTML='<span></span><button type="button" aria-label="Fechar">\u00d7</button>';
 el.querySelector('span').textContent=msg;
 el.querySelector('button').onclick=function(){el.remove()};
 c.appendChild(el);
 setTimeout(function(){
  el.classList.add('saindo');
  setTimeout(function(){el.remove()},400);
 },9000);
}

try{
 if(typeof toast==='function'){
  toast=function(m,t){aviso(m,t)};
 }
}catch(e){console.log('nao foi possivel substituir o toast:',e.message)}


/* ---------- marcar eventos pendentes na agenda ---------- */
function idDoCard(el){
 const on=el.getAttribute('onclick')||'';
 const m=on.match(/openModal\(\s*['"]([^'"]+)['"]\s*\)/);
 return m?m[1]:null;
}

function cardDe(el){
 const classes=['month-event','event','list-item'];
 let n=el;
 for(let i=0;i<5&&n;i++){
  if(n.classList){
   for(let j=0;j<classes.length;j++){
    if(n.classList.contains(classes[j]))return n;
   }
  }
  n=n.parentElement;
 }
 return el;
}

function marcarPendentesNaTela(){
 document.querySelectorAll('.pendente,.recusado').forEach(function(e){
  e.classList.remove('pendente','recusado');
  e.removeAttribute('data-tip');
  if(e.getAttribute('data-tiptitle')){e.removeAttribute('title');e.removeAttribute('data-tiptitle')}
 });

 let marcados=0;
 events.forEach(function(ev){
  const k=String(ev.id);
  const rec=recusas[k];
  const pend=estaPendente(k);
  if(!rec&&!pend)return;

  const achados=[];
  document.querySelectorAll('[onclick]').forEach(function(el){
   const on=el.getAttribute('onclick')||'';
   if(on.indexOf('openModal')<0)return;
   if(on.indexOf("'"+k+"'")<0&&on.indexOf('"'+k+'"')<0)return;
   const c=cardDe(el);
   if(achados.indexOf(c)<0)achados.push(c);
  });
  document.querySelectorAll('.month-event,.event,.list-item').forEach(function(el){
   if(idDoCard(el)===k&&achados.indexOf(el)<0)achados.push(el);
  });

  achados.forEach(function(el){
   if(rec){
    el.classList.add('recusado');
    el.setAttribute('data-tip','Recusado: '+rec);
   }else{
    el.classList.add('pendente');
    const meu=(usuario&&donos[k]===usuario.id);
    el.setAttribute('data-tip', meu
     ? 'Seu evento aguarda aprova\u00e7\u00e3o da Secretaria Geral'
     : 'Evento proposto, aguardando aprova\u00e7\u00e3o \u2014 pode n\u00e3o se confirmar');
   }
   if(el.closest&&el.closest('.cad-tab')){el.title=el.getAttribute('data-tip');el.setAttribute('data-tiptitle','1')}
   marcados++;
  });
 });

 const pendentes=events.filter(function(e){return estaPendente(e.id)||recusas[String(e.id)]}).length;
 if(pendentes!==_ultPend||marcados!==_ultMarc){
  _ultPend=pendentes;_ultMarc=marcados;
  console.log('[nuvem] eventos a marcar:',pendentes,'| cards marcados:',marcados,
              '| cards na tela:',document.querySelectorAll('.month-event,.event,.list-item').length);
 }
}

function avisarAutorRecusas(){
 if(!usuario)return;
 for(const id in recusas){
  if(_recusasVistas[id])continue;
  if(donos[id]!==usuario.id&&!(ehSecretaria()))continue;
  if(donos[id]!==usuario.id)continue;
  _recusasVistas[id]=true;
  const ev=events.filter(function(e){return String(e.id)===id})[0];
  const t=ev?(ev.title||'evento'):'evento';
  aviso('"'+t+'" foi recusado pela Secretaria Geral. Motivo: '+recusas[id]+
        '. Abra o evento, corrija e salve para reenviar.','info');
 }
}


/* ---------- diagnostico de permissoes ---------- */
async function abrirDiagnostico(){
 if(document.getElementById('telaDiag'))return;
 const bg=document.createElement('div');
 bg.id='telaDiag';
 bg.innerHTML=
  '<div class="cf-card">'+
   '<div class="cf-topo"><h3>Diagn\u00f3stico</h3>'+
   '<span><button type="button" class="chip" id="dgCopiar">Copiar</button> '+
   '<button type="button" class="chip" id="dgFechar">Fechar</button></span></div>'+
   '<pre id="dgTexto">Executando...</pre>'+
  '</div>';
 document.body.appendChild(bg);
 document.getElementById('dgFechar').onclick=function(){bg.remove()};
 document.getElementById('dgCopiar').onclick=function(){
  const t=document.getElementById('dgTexto').textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){aviso('Copiado.')});
 };
 document.getElementById('dgTexto').textContent=await rodarDiagnostico();
}

async function rodarDiagnostico(){
 const L=[];
 function add(k,v){L.push(k+': '+v)}
 add('SDK carregado',!!sb);
 add('Sessao',usuario?usuario.email:'SEM LOGIN');
 add('UID',usuario?usuario.id:'-');
 if(perfil){
  add('Perfil.papel',perfil.papel);
  add('Perfil.setor',JSON.stringify(perfil.setor));
  add('Perfil.congregacao',JSON.stringify(perfil.congregacao));
  add('Perfil.nome',JSON.stringify(perfil.nome));
 }else{
  add('Perfil','NAO ENCONTRADO (sem permissao para escrever)');
 }
 add('Congregacoes carregadas',CONGREGACOES.length);
 add('Eventos locais',events.length);
 add('Chave localStorage',chaveEventos||'NAO DETECTADA');
 add('Pausado',pausado);
 add('Chave descoberta',descobrirChave()||'nenhuma');
 add('Ha diferenca para enviar',haDiferenca());
 const ult=events[events.length-1];
 if(ult)add('Ultimo evento local',JSON.stringify({id:ult.id,title:ult.title,date:ult.date,setor:ult.setor,location:ult.location}));

 if(sb&&usuario){
  const idT='diag-'+Date.now();
  const dados={
   title:'TESTE DIAGNOSTICO',
   date:new Date().toISOString().slice(0,10),
   time:'23:59',
   category:'Culto / Evento',
   setor:(perfil&&perfil.setor)||'',
   location:(perfil&&perfil.congregacao)||''
  };
  add('Teste enviando setor',JSON.stringify(dados.setor));
  add('Teste enviando location',JSON.stringify(dados.location));
  const ins=await sb.from('eventos').insert([{id:idT,dados:dados}]);
  if(ins.error){
   add('TESTE DE GRAVACAO','FALHOU - '+ins.error.message);
   if(ins.error.details)add('Detalhes',ins.error.details);
   if(ins.error.hint)add('Dica',ins.error.hint);
  }else{
   add('TESTE DE GRAVACAO','OK - gravou');
   const ver=await sb.from('eventos').select('id,aprovado').eq('id',idT);
   if(!ver.error&&ver.data&&ver.data.length)add('Aprovado ao gravar',ver.data[0].aprovado);
   else add('Releitura','nao retornou a linha');
   const del=await sb.from('eventos').delete().eq('id',idT);
   add('Limpeza do teste',del.error?('FALHOU - '+del.error.message):'OK');
  }
 }
 const m=acharModal();
 if(m){
  const cc=acharCampoCongregacao(m), cs=acharCampoSetor(m);
  add('Campo congregacao',cc?(cc.id||cc.tagName):'nao encontrado');
  add('Campo setor',cs?(cs.id||cs.tagName):'nao encontrado');
 }
 return L.join('\n');
}


/* ---------- sino: painel conforme o perfil ---------- */
function abrirSino(){
 if(ehSecretaria())return abrirAprovacoes();
 return abrirNotificacoes();
}

function minhasNotificacoes(){
 if(!usuario)return [];
 const naoEnv=[],rec=[],pen=[],apr=[];
 events.forEach(function(e){
  const id=String(e.id);
  const dono=donos[id];
  const meu=(dono===usuario.id)||(dono===undefined&&!(id in ultimoEstado));
  if(!meu)return;
  if(!(id in aprovados))naoEnv.push({e:e,tipo:'naoenviado'});
  else if(recusas[id])rec.push({e:e,tipo:'recusado',msg:recusas[id]});
  else if(aprovados[id]===true)apr.push({e:e,tipo:'aprovado'});
  else pen.push({e:e,tipo:'pendente'});
 });
 apr.sort(function(a,b){return String(b.e.date||'').localeCompare(String(a.e.date||''))});
 return naoEnv.concat(rec,pen,apr.slice(0,8));
}

function atualizarSino(){
 const marca=document.getElementById('blQtd');
 if(!marca||!perfil)return;
 if(ehSecretaria())return;
 const lista=minhasNotificacoes();
 const recusados=lista.filter(function(x){
  return x.tipo==='recusado'||x.tipo==='naoenviado';
 }).length;
 const pendentes=lista.filter(function(x){return x.tipo==='pendente'}).length;
 const n=recusados||pendentes;
 marca.textContent=n?String(n):'';
 const bt=marca.parentElement;
 if(bt){
  bt.classList.toggle('tem',recusados>0);
  bt.classList.toggle('espera',recusados===0&&pendentes>0);
 }
}

function abrirNotificacoes(){
 if(document.getElementById('telaAprov'))return;
 const lista=minhasNotificacoes();
 const bg=document.createElement('div');
 bg.id='telaAprov';
 let itens='';
 if(!lista.length){
  itens='<div class="cf-item"><div class="cf-quem"><span>Voc\u00ea ainda n\u00e3o criou eventos.</span></div></div>';
 }else{
  lista.forEach(function(x){
   const d=x.e||{};
   const quando=(d.date||'')+(d.time?' \u00e0s '+d.time:'');
   const onde=[d.setor,d.location].filter(Boolean).join(' \u2013 ');
   let selo='',extra='',cls='';
   if(x.tipo==='naoenviado'){
    selo='<em class="nt-recusado">N\u00e3o enviado</em>';
    extra='<span class="ap-motivo">Este evento ainda n\u00e3o foi gravado no servidor.</span>'+
          '<span>Confira sua conex\u00e3o e se setor e congrega\u00e7\u00e3o s\u00e3o os do seu perfil.</span>';
    cls=' ap-recusado';
   }else if(x.tipo==='recusado'){
    selo='<em class="nt-recusado">Recusado</em>';
    extra='<span class="ap-motivo">Motivo: '+x.msg+'</span>'+
          '<span>Corrija o evento e salve para reenviar.</span>';
    cls=' ap-recusado';
   }else if(x.tipo==='pendente'){
    selo='<em class="nt-pendente">Aguardando aprova\u00e7\u00e3o</em>';
   }else{
    selo='<em class="nt-aprovado">Publicado</em>';
   }
   itens+='<div class="cf-item ap-item'+cls+'">'+
    '<div class="cf-quem"><b>'+(d.title||'(sem t\u00edtulo)')+'</b>'+
    '<span>'+quando+(onde?' | '+onde:'')+'</span>'+extra+'</div>'+
    selo+
    '<button type="button" class="chip nt-abrir" data-id="'+d.id+'">Abrir</button>'+
    (x.tipo==='recusado'?'<button type="button" class="chip nt-excluir" data-id="'+d.id+'">Excluir</button>':'')+
   '</div>';
  });
 }
 bg.innerHTML=
  '<div class="cf-card">'+
   '<div class="cf-topo"><h3>Minhas notifica\u00e7\u00f5es</h3>'+
   '<button type="button" class="chip" id="apFechar">Fechar</button></div>'+
   '<div class="cf-lista">'+itens+'</div>'+
   '<p class="cf-nota">Eventos que voc\u00ea cria passam pela aprova\u00e7\u00e3o da Secretaria Geral antes de '+
   'aparecerem para as outras pessoas. Se algum for recusado, o motivo aparece aqui.</p>'+
  '</div>';
 document.body.appendChild(bg);
 document.getElementById('apFechar').onclick=function(){bg.remove()};
 bg.querySelectorAll('.nt-excluir').forEach(function(b){
  b.onclick=function(){
   const id=b.getAttribute('data-id');
   bg.remove();
   excluirRecusado(id);
  };
 });
 bg.querySelectorAll('.nt-abrir').forEach(function(b){
  b.onclick=function(){
   const id=b.getAttribute('data-id');
   bg.remove();
   if(typeof openModal==='function')openModal(id);
  };
 });
}


/* ---------- ambito: Congregacao ---------- */
const AMBITO_NOVO='Congrega\u00e7\u00e3o';
const COR_CONGR='#7c3aed';

function garantirAmbito(){
 ['fScope','scopeFilter'].forEach(function(id){
  const sel=document.getElementById(id);
  if(!sel)return;
  let tem=false;
  for(let i=0;i<sel.options.length;i++){
   if(sel.options[i].value===AMBITO_NOVO||sel.options[i].textContent===AMBITO_NOVO)tem=true;
  }
  if(!tem){
   const o=document.createElement('option');
   o.value=AMBITO_NOVO;o.textContent=AMBITO_NOVO;
   sel.appendChild(o);
  }
 });
 const sf=document.getElementById('scopeFilter');
 if(sf){
  for(let i=0;i<sf.options.length;i++){
   if(sf.options[i].value===''){sf.options[i].textContent='Todos os \u00e2mbitos';break}
  }
 }
 try{
  if(typeof CORES==='object'&&CORES){
   CORES[AMBITO_NOVO]=COR_CONGR;
   if(typeof montarTodosChips==='function')montarTodosChips();
  }
 }catch(e){}
}

function aplicarClasseAmbito(){
 const cards=document.querySelectorAll('.month-event,.event,.list-item,[onclick*="openModal"]');
 for(let i=0;i<cards.length;i++){
  const el=cards[i];
  const id=idDoCard(el);
  if(!id)continue;
  const ev=events.filter(function(e){return String(e.id)===String(id)})[0];
  if(!ev)continue;
  const amb=ev.scope||'Setor';
  const congr=(amb===AMBITO_NOVO);
  el.classList.toggle('s-congr',congr);
  if(congr)el.classList.remove('s-setor','s-campo');
  const selo=el.querySelector('.scope');
  if(selo){
   selo.classList.toggle('congr',congr);
   selo.classList.toggle('campo',amb==='Campo');
  }
 }
 document.querySelectorAll('.scope').forEach(function(s){
  const t=(s.textContent||'').trim();
  if(t===AMBITO_NOVO){s.classList.add('congr');s.classList.remove('campo')}
  else if(t==='Campo'){s.classList.add('campo');s.classList.remove('congr')}
  else{s.classList.remove('campo','congr')}
 });
}


function dadosServidor(){
 const L=['Erro na consulta: '+(_erroPendentes||'nenhum'),
          'Total de eventos no servidor: '+_servidor.length,
          'Meu papel: '+(perfil?perfil.papel:'-'),''];
 _servidor.forEach(function(x){
  L.push([x.id,(x.dados&&x.dados.title)||'(sem titulo)',
          'aprovado='+x.aprovado,
          'autor='+(x.criado_por?String(x.criado_por).slice(0,8):'null'),
          x.recusa?('recusa='+x.recusa):''].filter(Boolean).join(' | '));
 });
 const t=L.join('\n');
 console.log(t);
 return t;
}
window.dadosServidor=dadosServidor;


/* ---------- aprovar / recusar de dentro do evento ---------- */
async function aprovarEvento(id){
 const u=await sb.from('eventos').update({aprovado:true,recusa:null,recusado_em:null}).eq('id',id);
 if(u.error){aviso('Erro: '+u.error.message);return false}
 aprovados[String(id)]=true;
 delete recusas[String(id)];
 marcarPendentesNaTela();
 aviso('Evento aprovado e publicado.');
 contarPendentes(false);
 baixarNuvem();
 return true;
}

async function recusarEvento(id,motivo){
 const u=await sb.from('eventos')
  .update({aprovado:false,recusa:motivo,recusado_em:new Date().toISOString()})
  .eq('id',id);
 if(u.error){aviso('Erro: '+u.error.message);return false}
 aprovados[String(id)]=false;
 recusas[String(id)]=motivo;
 marcarPendentesNaTela();
 aviso('Recusa registrada. O autor ser\u00e1 avisado.');
 contarPendentes(false);
 baixarNuvem();
 return true;
}

function botoesModeracao(caixa,id){
 if(!ehSecretaria())return;
 const bts=document.createElement('div');
 bts.className='mod-bts';
 bts.innerHTML='<button type="button" class="chip ap-ok">Aprovar</button>'+
               '<button type="button" class="chip ap-no">Recusar</button>';
 caixa.appendChild(bts);
 bts.querySelector('.ap-ok').onclick=async function(ev){
  ev.currentTarget.disabled=true;
  if(await aprovarEvento(id))caixa.textContent='Evento aprovado e publicado.';
 };
 bts.querySelector('.ap-no').onclick=function(){
  if(caixa.querySelector('.mod-forma'))return;
  const f=document.createElement('div');
  f.className='mod-forma';
  f.innerHTML='<textarea rows="2" placeholder="Motivo da recusa"></textarea>'+
              '<button type="button" class="chip ap-confirmar">Confirmar recusa</button>';
  caixa.appendChild(f);
  const ta=f.querySelector('textarea');
  ta.focus();
  f.querySelector('.ap-confirmar').onclick=async function(ev){
   const motivo=ta.value.trim();
   if(!motivo){aviso('Descreva o motivo da recusa.');ta.focus();return}
   ev.currentTarget.disabled=true;
   if(await recusarEvento(id,motivo))caixa.textContent='Recusa registrada: '+motivo;
  };
 };
}


function avisoTravado(m,motivo){
 const antigo=document.getElementById('travAviso');
 if(antigo)antigo.remove();
 if(!motivo)return;
 const d=document.createElement('div');
 d.id='travAviso';
 d.textContent=(motivo==='publicado')
  ? 'Evento j\u00e1 aprovado e publicado. A partir daqui, s\u00f3 a Secretaria Geral pode alterar ou excluir.'
  : 'Este evento n\u00e3o foi criado por voc\u00ea. Apenas o autor e a Secretaria Geral podem '+
    'alterar ou excluir.';
 const alvo=m.querySelector('.form-grid')||m;
 alvo.insertBefore(d,alvo.firstChild);
}


/* ---------- chips de congregacao seguem o setor filtrado ---------- */
function ajustarChipsCongr(){
 const box=document.getElementById('chipsLoc');
 const loc=document.getElementById('locationFilter');
 if(!box||!loc||!CONGREGACOES.length)return;
 const selSetor=document.getElementById('setorFilter');
 const setor=selSetor?selSetor.value:'';
 const permitidas=setor
  ? CONGREGACOES.filter(function(c){return c.setor===setor}).map(function(c){return c.nome})
  : null;

 if(permitidas&&loc.value&&permitidas.indexOf(loc.value)<0){
  loc.value='';
  if(typeof render==='function')render();
  return;
 }

 const btns=box.querySelectorAll('.chip');
 for(let i=0;i<btns.length;i++){
  const b=btns[i];
  const t=(b.textContent||'').trim();
  const ehTodas=(i===0)||/^todas/i.test(t);
  const mostrar=(!permitidas)||ehTodas||(permitidas.indexOf(t)>=0);
  b.style.display=mostrar?'':'none';
 }
}









/* ---------- visao do ano ---------- */
const DIAS_SEMANA=['D','S','T','Q','Q','S','S'];

const TINTA_AMBITO={
 'Campo':{fundo:'#fadedd',texto:'#8c2f27'},
 'Setor':{fundo:'#d5efec',texto:'#0a5d57'}
};
TINTA_AMBITO[AMBITO_NOVO]={fundo:'#ebe2fa',texto:'#4a2a7d'};

function fundoDoDia(ambitos){
 if(!ambitos.length)return '';
 if(ambitos.length===1){
  const c=TINTA_AMBITO[ambitos[0]]||TINTA_AMBITO['Setor'];
  return 'background:'+c.fundo+';color:'+c.texto+';';
 }
 const fatia=Math.round(100/ambitos.length);
 const partes=[];
 ambitos.forEach(function(a,i){
  const c=(TINTA_AMBITO[a]||TINTA_AMBITO['Setor']).fundo;
  partes.push(c+' '+(i*fatia)+'%');
  partes.push(c+' '+((i+1)*fatia)+'%');
 });
 const t=(TINTA_AMBITO[ambitos[0]]||TINTA_AMBITO['Setor']).texto;
 return 'background:linear-gradient(135deg,'+partes.join(',')+');color:'+t+';';
}


function montarBotaoAno(){
 if(document.getElementById('btAno'))return;
 const sel=acharSelectVisao();
 if(!sel||!sel.parentElement){setTimeout(montarBotaoAno,700);return}
 const b=document.createElement('button');
 b.id='btAno';
 b.type='button';
 b.className='nav-ano';
 b.textContent='Ano';
 b.title='Ver os doze meses';
 b.onclick=abrirVisaoAno;
 sel.parentElement.insertBefore(b,sel.nextSibling);
}

function abrirVisaoAno(){
 const ano=anoVisivel();
 const lista=(typeof filtered==='function')?filtered():events.slice();
 const porDia={};
 lista.forEach(function(e){
  const d=String(e.date||'');
  if(d.slice(0,4)!==String(ano))return;
  (porDia[d]=porDia[d]||[]).push(e);
 });

 let html='<div class="va-caixa"><div class="va-topo">'+
  '<b>Ano de '+ano+'</b>'+
  '<span class="va-resumo">'+Object.keys(porDia).length+' dia(s) com evento</span>'+
  '<button type="button" class="va-x">&times;</button></div>'+
  '<div class="va-grade">';

 for(let m=0;m<12;m++){
  const primeiro=new Date(ano,m,1);
  const ultimo=new Date(ano,m+1,0);
  html+='<div class="va-mes"><h5>'+MESES[m]+'</h5><div class="va-dias">';
  DIAS_SEMANA.forEach(function(d){html+='<i class="va-cab">'+d+'</i>'});
  for(let k=0;k<primeiro.getDay();k++)html+='<i></i>';
  for(let dia=1;dia<=ultimo.getDate();dia++){
   const iso=ano+'-'+String(m+1).padStart(2,'0')+'-'+String(dia).padStart(2,'0');
   const evs=porDia[iso];
   if(!evs){html+='<i>'+dia+'</i>';continue}
   const temPend=evs.some(function(e){return estaPendente(e.id)});
   const ambitos=[];
   evs.forEach(function(e){
    const a=(e.scope||'Setor');
    if(ambitos.indexOf(a)<0)ambitos.push(a);
   });
   const ordem=['Campo','Setor',AMBITO_NOVO];
   ambitos.sort(function(x,y){return ordem.indexOf(x)-ordem.indexOf(y)});
   const fundo=fundoDoDia(ambitos);
   const cls='va-tem'+(temPend?' va-pend':'');
   const titulos=evs.map(function(e){
    return e.time+' '+e.title+' ('+(e.scope||'Setor')+')';
   }).join(' | ');
   html+='<i class="'+cls+'" data-dia="'+iso+'" style="'+fundo+'" title="'+
         String(titulos).replace(/"/g,'&quot;')+'">'+dia+'</i>';
  }
  html+='</div></div>';
 }
 html+='</div><p class="va-legenda">'+
  '<span class="va-p" style="background:'+TINTA_AMBITO['Campo'].fundo+'"></span> Campo &nbsp; '+
  '<span class="va-p" style="background:'+TINTA_AMBITO['Setor'].fundo+'"></span> Setor &nbsp; '+
  '<span class="va-p" style="background:'+TINTA_AMBITO[AMBITO_NOVO].fundo+'"></span> Congrega\u00e7\u00e3o &nbsp; '+
  '<span class="va-p p3"></span> aguardando aprova\u00e7\u00e3o &nbsp;&nbsp;'+
  'Dias com mais de um \u00e2mbito aparecem divididos. Clique num dia para abrir o m\u00eas.</p></div>';

 const bg=document.createElement('div');
 bg.id='visaoAno';
 bg.innerHTML=html;
 document.body.appendChild(bg);

 function fechar(){bg.remove()}
 bg.querySelector('.va-x').onclick=fechar;
 bg.addEventListener('click',function(e){if(e.target===bg)fechar()});
 document.addEventListener('keydown',function esc(e){
  if(e.key==='Escape'){fechar();document.removeEventListener('keydown',esc)}
 });

 bg.querySelectorAll('.va-tem').forEach(function(el){
  el.onclick=function(){
   const iso=el.getAttribute('data-dia');
   if(!iso)return;
   const partes=iso.split('-');
   fechar();
   irParaMes(parseInt(partes[1],10)-1);
  };
 });
}

/* ---------- esconder o bloco Categorias da barra lateral ---------- */
function esconderCategorias(){
 const lateral=document.querySelector('.sidebar');
 if(!lateral)return;
 const titulos=lateral.querySelectorAll('h4');
 for(let i=0;i<titulos.length;i++){
  const t=titulos[i];
  if(semAcento(t.textContent||'').indexOf('categoria')<0)continue;
  t.style.display='none';
  const k=t.getAttribute('data-bloco');
  if(k){
   const corpo=lateral.querySelector('.bloco-corpo[data-bloco="'+k+'"]');
   if(corpo)corpo.style.display='none';
  }else{
   let n=t.nextElementSibling;
   while(n&&n.tagName!=='H4'){
    if(n.id==='versaoAgenda')break;
    n.style.display='none';
    n=n.nextElementSibling;
   }
  }
 }
}

/* ---------- blocos de filtro que abrem e fecham ---------- */
const CHAVE_BLOCOS='ieadesga_blocos_abertos';
const ABERTOS_PADRAO=['ambito','setores'];

function chaveDoBloco(titulo){
 return semAcento(titulo).replace(/[^a-z]/g,'');
}

function lerBlocos(){
 try{
  const v=localStorage.getItem(CHAVE_BLOCOS);
  if(v)return JSON.parse(v);
 }catch(e){}
 return null;
}

function gravarBlocos(lista){
 try{
  const f=_origSet||localStorage.setItem.bind(localStorage);
  f(CHAVE_BLOCOS,JSON.stringify(lista));
 }catch(e){}
}

function montarBlocosRecolhiveis(){
 const lateral=document.querySelector('.sidebar');
 if(!lateral)return;
 const titulos=lateral.querySelectorAll('h4');
 if(!titulos.length)return;

 let abertos=lerBlocos();
 if(!abertos)abertos=ABERTOS_PADRAO.slice();

 for(let i=0;i<titulos.length;i++){
  const t=titulos[i];
  if(t._recolhivel)continue;
  const k=chaveDoBloco(t.textContent||('bloco'+i));
  if(!k)continue;

  // reunir o que vem depois do titulo ate o proximo titulo
  const conteudo=[];
  let n=t.nextElementSibling;
  while(n&&n.tagName!=='H4'){
   if(n.id==='versaoAgenda')break;
   conteudo.push(n);
   n=n.nextElementSibling;
  }
  if(!conteudo.length)continue;

  const caixa=document.createElement('div');
  caixa.className='bloco-corpo';
  caixa.setAttribute('data-bloco',k);
  t.parentNode.insertBefore(caixa,conteudo[0]);
  conteudo.forEach(function(el){caixa.appendChild(el)});

  t._recolhivel=true;
  t.classList.add('bloco-titulo');
  t.setAttribute('data-bloco',k);
  t.setAttribute('role','button');
  t.setAttribute('tabindex','0');

  const seta=document.createElement('span');
  seta.className='bloco-seta';
  seta.textContent='\u25BE';
  t.appendChild(seta);

  const aberto=(abertos.indexOf(k)>=0);
  t.classList.toggle('fechado',!aberto);
  caixa.classList.toggle('fechado',!aberto);

  function alternar(){
   const agora=!caixa.classList.contains('fechado');
   caixa.classList.toggle('fechado',agora);
   t.classList.toggle('fechado',agora);
   let lista=lerBlocos()||ABERTOS_PADRAO.slice();
   const pos=lista.indexOf(k);
   if(agora){ if(pos>=0)lista.splice(pos,1); }
   else if(pos<0){ lista.push(k); }
   gravarBlocos(lista);
  }
  t.addEventListener('click',alternar);
  t.addEventListener('keydown',function(e){
   if(e.key==='Enter'||e.key===' '){e.preventDefault();alternar()}
  });
 }
}

/* ---------- tipografia igual a do portal ---------- */
function carregarFontes(){
 if(document.getElementById('fontesPortal'))return;
 const pre=document.createElement('link');
 pre.rel='preconnect';pre.href='https://fonts.gstatic.com';pre.crossOrigin='';
 document.head.appendChild(pre);
 const l=document.createElement('link');
 l.id='fontesPortal';
 l.rel='stylesheet';
 l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&'+
        'family=Inter:wght@400;500;600;700&display=swap';
 document.head.appendChild(l);
}

/* ---------- volta ao portal, com texto ---------- */
function montarVoltaPortal(){
 if(document.getElementById('voltaPortal'))return;
 const lateral=document.querySelector('.sidebar');
 if(!lateral){setTimeout(montarVoltaPortal,700);return}
 const a=document.createElement('a');
 a.id='voltaPortal';
 a.href='index.html';
 a.innerHTML='<span class="vp-seta">\u2190</span>'+
             '<span><b>Secretaria</b><small>Documentos e acessos</small></span>';
 const marca=lateral.querySelector('.brand');
 if(marca&&marca.nextSibling)lateral.insertBefore(a,marca.nextSibling);
 else lateral.insertBefore(a,lateral.firstChild);
}

/* ---------- menu lateral no celular ---------- */
function montarBotaoMenu(){
 if(document.getElementById('btMenu'))return;
 const lateral=document.querySelector('.sidebar');
 if(!lateral){setTimeout(montarBotaoMenu,700);return}

 const fundo=document.createElement('div');
 fundo.id='menuFundo';
 document.body.appendChild(fundo);

 const bt=document.createElement('button');
 bt.id='btMenu';
 bt.type='button';
 bt.setAttribute('aria-label','Abrir filtros');
 bt.innerHTML='<span></span><span></span><span></span>';
 document.body.appendChild(bt);

 function abrir(){
  document.body.classList.add('menu-aberto');
  bt.setAttribute('aria-label','Fechar filtros');
 }
 function fechar(){
  document.body.classList.remove('menu-aberto');
  bt.setAttribute('aria-label','Abrir filtros');
 }
 function alternar(){
  if(document.body.classList.contains('menu-aberto'))fechar();else abrir();
 }

 bt.addEventListener('click',alternar);
 fundo.addEventListener('click',fechar);
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape')fechar();
 });

 // escolher um filtro fecha a gaveta, para ver o resultado
 lateral.addEventListener('click',function(e){
  const alvo=e.target.closest('button,.chip,a');
  if(!alvo)return;
  if(alvo.classList&&alvo.classList.contains('brand-link'))return;
  if(document.body.classList.contains('menu-aberto'))setTimeout(fechar,180);
 });

 window.addEventListener('resize',function(){
  if(window.innerWidth>820)fechar();
 });
}

/* ---------- faixa do mes no modo escuro ---------- */
function corLuminosa(cor){
 const m=String(cor||'').match(/rgba?\(([^)]+)\)/);
 if(!m)return false;
 const p=m[1].split(',').map(function(x){return parseFloat(x)});
 if(p.length>3&&p[3]<0.15)return false;
 const f=function(c){c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)};
 const L=.2126*f(p[0])+.7152*f(p[1])+.0722*f(p[2]);
 return L>0.35;
}

function corrigirFaixaMes(){
 const escuro=(document.body.getAttribute('data-tema')==='dark');
 const h=tituloAgenda();
 if(!h)return;
 let n=h;
 for(let i=0;i<4&&n&&n!==document.body;i++){
  if(escuro){
   if(corLuminosa(getComputedStyle(n).backgroundColor)){
    n.setAttribute('data-faixa-mes','1');
    n.style.setProperty('background-color','#161f24','important');
    n.style.setProperty('border-color','#24313a','important');
   }
  }else if(n.getAttribute('data-faixa-mes')){
   n.style.removeProperty('background-color');
   n.style.removeProperty('border-color');
   n.removeAttribute('data-faixa-mes');
  }
  n=n.parentElement;
 }
 if(escuro){
  h.style.setProperty('color','#e6edf0','important');
  h.querySelectorAll('*').forEach(function(x){x.style.setProperty('color','#e6edf0','important')});
 }else{
  h.style.removeProperty('color');
  h.querySelectorAll('*').forEach(function(x){x.style.removeProperty('color')});
 }
}

function vigiarTema(){
 try{
  new MutationObserver(function(){setTimeout(corrigirFaixaMes,30)})
   .observe(document.body,{attributes:true,attributeFilter:['data-tema']});
 }catch(e){}
}

/* ---------- seletor de mes no titulo (restaurado) ---------- */
const MESES=['Janeiro','Fevereiro','Mar\u00e7o','Abril','Maio','Junho',
             'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

function semAcento(s){
 return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
}

function mesVisivel(){
 const h=tituloAgenda();
 const t=semAcento(h?h.textContent:'');
 for(let i=0;i<MESES.length;i++){
  if(t.indexOf(semAcento(MESES[i]))>=0)return i;
 }
 return new Date().getMonth();
}

function irParaMes(alvo){
 const s=acharSetas();
 if(!s.prev||!s.next){aviso('N\u00e3o encontrei as setas de navega\u00e7\u00e3o');return}
 let guarda=0;
 while(mesVisivel()!==alvo&&guarda<80){
  const atual=mesVisivel();
  let dif=alvo-atual;
  if(dif>6)dif-=12;
  if(dif<-6)dif+=12;
  (dif>0?s.next:s.prev).click();
  guarda++;
 }
 fecharSeletorMes();
 sincronizarAno();
}

function fecharSeletorMes(){
 const p=document.getElementById('mesPop');
 if(p)p.remove();
}

function abrirSeletorMes(){
 if(document.getElementById('mesPop')){fecharSeletorMes();return}
 const h=tituloAgenda();
 if(!h)return;
 const atual=mesVisivel();
 const pop=document.createElement('div');
 pop.id='mesPop';
 let html='<div class="mp-grade">';
 MESES.forEach(function(m,i){
  html+='<button type="button" class="mp-mes'+(i===atual?' on':'')+'" data-m="'+i+'">'+
        m.slice(0,3)+'</button>';
 });
 html+='</div>';
 pop.innerHTML=html;
 const r=h.getBoundingClientRect();
 pop.style.top=(r.bottom+6)+'px';
 pop.style.left=Math.max(8,r.left)+'px';
 document.body.appendChild(pop);
 pop.querySelectorAll('.mp-mes').forEach(function(b){
  b.onclick=function(){irParaMes(parseInt(b.getAttribute('data-m'),10))};
 });
 setTimeout(function(){document.addEventListener('click',aoClicarFora,{once:true})},0);
}

function aoClicarFora(ev){
 const pop=document.getElementById('mesPop');
 const h=tituloAgenda();
 if(!pop)return;
 if(pop.contains(ev.target)||(h&&h.contains(ev.target))){
  document.addEventListener('click',aoClicarFora,{once:true});
  return;
 }
 fecharSeletorMes();
}

function ligarTituloMes(){
 const h=tituloAgenda();
 if(!h||h._ligadoMes)return;
 h._ligadoMes=true;
 h.classList.add('titulo-clicavel');
 h.title='Escolher o m\u00eas';
 h.addEventListener('click',function(ev){ev.stopPropagation();abrirSeletorMes()});
}

/* ---------- logo leva de volta ao portal ---------- */
function ligarLogoPortal(){
 const b=document.querySelector('.brand');
 if(!b){setTimeout(ligarLogoPortal,600);return}
 if(b.querySelector('a.brand-link'))return;
 const a=document.createElement('a');
 a.className='brand-link';
 a.href='index.html';
 a.title='Voltar \u00e0 Secretaria';
 a.setAttribute('aria-label','Voltar \u00e0 p\u00e1gina inicial da Secretaria');
 while(b.firstChild)a.appendChild(b.firstChild);
 b.appendChild(a);
}


/* ---------- marca de versao ---------- */
function marcarVersao(){
 if(document.getElementById('versaoAgenda'))return;
 const alvo=document.querySelector('.legend')||document.querySelector('.sidebar');
 if(!alvo){setTimeout(marcarVersao,700);return}
 const p=document.createElement('p');
 p.id='versaoAgenda';
 p.textContent='Agenda v144 \u00b7 22.12.2026';
 alvo.appendChild(p);
}


/* ---------- filtro de mes na visao Lista ---------- */
let mesLista='';

function acharSelectVisao(){
 const sels=document.querySelectorAll('select');
 for(let i=0;i<sels.length;i++){
  const txt=[];
  for(let j=0;j<sels[i].options.length;j++){
   txt.push(semAcento(sels[i].options[j].textContent));
  }
  if(txt.indexOf('lista')>=0&&txt.indexOf('mes')>=0)return sels[i];
 }
 return null;
}

function ehVisaoLista(){
 const v=acharSelectVisao();
 if(!v)return false;
 const o=v.options[v.selectedIndex];
 return semAcento(o?o.textContent:'')==='lista';
}

function montarFiltroMes(){
 const v=acharSelectVisao();
 if(!v||!v.parentElement)return;
 if(!document.getElementById('mesLista')){
  const sel=document.createElement('select');
  sel.id='mesLista';
  sel.className='select';
  sel.title='Filtrar por m\u00eas';
  let html='<option value="">Todos os meses</option>';
  MESES.forEach(function(m,i){html+='<option value="'+i+'">'+m+'</option>'});
  sel.innerHTML=html;
  sel.addEventListener('change',function(){
   mesLista=sel.value;
   if(typeof render==='function')render();
  });
  v.parentElement.insertBefore(sel,v.nextSibling);
 }
 if(!v._ligadoMesLista){
  v._ligadoMesLista=true;
  v.addEventListener('change',function(){setTimeout(ajustarFiltroMes,0)});
 }
 ajustarFiltroMes();
}

function ajustarFiltroMes(){
 const sel=document.getElementById('mesLista');
 if(!sel)return;
 const lista=ehVisaoLista();
 sel.style.display=lista?'':'none';
 if(!lista&&mesLista!==''){
  mesLista='';sel.value='';
  if(typeof render==='function')render();
 }
}

function ligarFiltroMesNoFiltered(){
 try{
  if(typeof filtered!=='function'||filtered._comMes)return;
  const _f=filtered;
  const novo=function(){
   let arr=_f.apply(null,arguments);
   if(mesLista!==''){
    const m=parseInt(mesLista,10);
    const a=anoVisivel();
    arr=arr.filter(function(e){
     const d=new Date(String(e.date)+'T12:00');
     return !isNaN(d)&&d.getMonth()===m&&d.getFullYear()===a;
    });
   }
   return arr;
  };
  novo._comMes=true;
  filtered=novo;
 }catch(e){console.log('nao foi possivel ligar o filtro de mes:',e.message)}
}







/* ---------- relatorio de exclusao na tela ---------- */
let _passosExcl = [];

function passoExcl(txt){
 _passosExcl.push(txt);
 console.log('[excluir]', txt);
}

function mostrarRelatorioExcl(){
 if(!_passosExcl.length)return;
 const velho=document.getElementById('relExcl');
 if(velho)velho.remove();
 const bg=document.createElement('div');
 bg.id='relExcl';
 bg.innerHTML='<div class="re-caixa">'+
  '<div class="re-topo"><b>O que aconteceu na exclus\u00e3o</b>'+
  '<button type="button" class="re-x">&times;</button></div>'+
  '<ol class="re-lista">'+_passosExcl.map(function(t){
    return '<li>'+String(t).replace(/</g,'&lt;')+'</li>';
  }).join('')+'</ol>'+
  '<p class="re-pe">Mande um print desta caixa se o evento voltar.</p>'+
  '</div>';
 document.body.appendChild(bg);
 bg.querySelector('.re-x').onclick=function(){bg.remove()};
 bg.addEventListener('click',function(e){if(e.target===bg)bg.remove()});
}

/* ---------- intencao explicita de excluir ---------- */
let intencaoExcluir = {};
let ultimoAberto = {id:null, quando:0};
const JANELA_INTENCAO = 20000;
const JANELA_ABERTO = 180000;

function registrarIntencao(id){
 if(!id)return;
 intencaoExcluir[String(id)]=Date.now();
}
function temIntencao(id){
 const k=String(id);
 const t=intencaoExcluir[k];
 if(t && (Date.now()-t) < JANELA_INTENCAO)return true;
 if(ultimoAberto.id===k && (Date.now()-ultimoAberto.quando) < JANELA_ABERTO)return true;
 return false;
}

function motivoIntencao(id){
 const k=String(id);
 const t=intencaoExcluir[k];
 if(t && (Date.now()-t) < JANELA_INTENCAO)return 'clique no botao Excluir';
 if(ultimoAberto.id===k && (Date.now()-ultimoAberto.quando) < JANELA_ABERTO){
  return 'evento aberto por voce ha '+Math.round((Date.now()-ultimoAberto.quando)/1000)+'s';
 }
 return 'nenhuma';
}
function ligarBotaoExcluir(m,id){
 if(!m||!id)return;
 ultimoAberto={id:String(id),quando:Date.now()};
 const bd=document.getElementById('deleteBtn');
 if(bd&&!bd._ligadoIntencao){
  bd._ligadoIntencao=true;
  bd.addEventListener('click',function(){registrarIntencao(ultimoAberto.id)},true);
 }
 const alvos=m.querySelectorAll('button,a,[role="button"],.btn,.chip,span[onclick],div[onclick]');
 for(let i=0;i<alvos.length;i++){
  const el=alvos[i];
  const t=semAcento((el.textContent||'')+' '+(el.getAttribute('title')||'')+' '+
                    (el.getAttribute('aria-label')||'')+' '+(el.className||''));
  if(!/exclu|apag|remov|delet|lixeir|trash|delete/.test(t))continue;
  if(el._ligadoIntencao)continue;
  el._ligadoIntencao=true;
  el.addEventListener('click',function(){registrarIntencao(id)},true);
 }
 /* rede de seguranca: qualquer clique dentro do formulario mantem o evento em foco */
 if(!m._ligadoFoco){
  m._ligadoFoco=true;
  m.addEventListener('click',function(){
   if(ultimoAberto.id)ultimoAberto.quando=Date.now();
  },true);
 }
}

/* ---------- verdade do servidor ao recusar ---------- */
async function conferirNoServidor(id){
 const r=await sb.from('eventos')
   .select('id,criado_por,aprovado,recusa')
   .eq('id',String(id)).maybeSingle();
 if(r.error)return {erro:r.error.message};
 if(!r.data)return {inexistente:true};
 return {linha:r.data};
}

async function tratarExclusaoSemEfeito(id,contexto){
 const v=await conferirNoServidor(id);
 passoExcl('O servidor apagou 0 linhas. Conferindo se o evento ainda existe...');
 console.log('[excluir] conferencia de',id,':',
             v.inexistente?'nao existe mais no servidor':(v.erro?('erro '+v.erro):JSON.stringify(v.linha)));

 if(v.inexistente){
  marcarExcluido(id);
  for(let i=events.length-1;i>=0;i--){
   if(String(events[i].id)===String(id))events.splice(i,1);
  }
  delete ultimoEstado[String(id)];
  delete recusas[String(id)];
  delete aprovados[String(id)];
  gravarLocal();
  render();
  atualizarSino();
  aviso('Evento exclu\u00eddo.');
  return 'apagado';
 }

 if(v.erro){
  aviso('N\u00e3o consegui confirmar no servidor: '+v.erro);
  return 'erro';
 }

 const L=v.linha;
 const meu=(usuario&&L.criado_por===usuario.id);
 let motivo;
 if(!L.criado_por)motivo='o evento n\u00e3o tem autor registrado no servidor';
 else if(!meu)motivo='o autor registrado no servidor \u00e9 outra pessoa';
 else if(L.aprovado)motivo='o evento consta como aprovado no servidor';
 else motivo='a regra de permiss\u00e3o recusou sem motivo aparente';

 aviso('N\u00e3o foi poss\u00edvel '+contexto+': '+motivo+
       '. [servidor \u2014 autor: '+(L.criado_por?String(L.criado_por).slice(0,8):'nenhum')+
       ' | aprovado: '+String(L.aprovado)+
       ' | recusa: '+(L.recusa?'sim':'nao')+
       ' | voc\u00ea: '+(usuario?String(usuario.id).slice(0,8):'-')+
       ' | papel: '+((perfil&&perfil.papel)||'-')+']');
 return 'recusado';
}

function diagnosticoRecusa(id,acao){
 const k=String(id);
 const dono=donos[k];
 const meu=(dono===usuario?usuario.id:null);
 const partes=[];
 partes.push('O servidor n\u00e3o autorizou '+acao+' este evento.');
 if(!dono)partes.push('Este evento n\u00e3o tem autor registrado \u2014 s\u00f3 a Secretaria Geral pode agir sobre ele.');
 else if(usuario&&dono!==usuario.id)partes.push('Ele foi criado por outra pessoa.');
 else if(aprovados[k]===true)partes.push('Ele j\u00e1 foi aprovado, e a partir da\u00ed s\u00f3 a Secretaria Geral altera.');
 else partes.push('Motivo n\u00e3o identificado.');
 partes.push('[seu papel: '+((perfil&&perfil.papel)||'sem perfil')+
             ' | autor: '+(dono?String(dono).slice(0,8):'nenhum')+
             ' | voc\u00ea: '+(usuario?String(usuario.id).slice(0,8):'-')+
             ' | aprovado: '+String(aprovados[k])+']');
 return partes.join(' ');
}

/* ---------- registro dos excluidos ---------- */
const CHAVE_LIXEIRA='ieadesga_excluidos';
let lixeira={};
try{lixeira=JSON.parse(localStorage.getItem(CHAVE_LIXEIRA)||'{}')||{}}catch(e){lixeira={}}

function gravarLixeira(){
 try{
  const f=_origSet||localStorage.setItem.bind(localStorage);
  f(CHAVE_LIXEIRA,JSON.stringify(lixeira));
 }catch(e){}
}

function marcarExcluido(id){
 lixeira[String(id)]=Date.now();
 gravarLixeira();
}

function purgarLixeira(){
 let mudou=false;
 for(let i=events.length-1;i>=0;i--){
  if(lixeira[String(events[i].id)]){events.splice(i,1);mudou=true}
 }
 if(mudou){gravarLocal();if(typeof render==='function')render()}
 return mudou;
}

function limparLixeiraAntiga(idsNoServidor){
 let mudou=false;
 const limite=7*24*60*60*1000;
 Object.keys(lixeira).forEach(function(k){
  if(idsNoServidor&&idsNoServidor.has(k)){delete lixeira[k];mudou=true;return}
  if(Date.now()-Number(lixeira[k]||0)>limite){delete lixeira[k];mudou=true}
 });
 if(mudou)gravarLixeira();
}

/* ---------- autor age sobre o evento recusado ---------- */
function fecharModal(m){
 if(!m)return;
 const bts=m.querySelectorAll('button');
 for(let i=0;i<bts.length;i++){
  const t=(bts[i].textContent||'').trim().toLowerCase();
  if(t==='cancelar'||t==='fechar'||t==='\u00d7'||t==='x'){bts[i].click();return}
 }
 m.style.display='none';
}

async function excluirRecusado(id){
 if(!sb||!usuario)return;
 if(!confirm('Excluir definitivamente este evento recusado?'))return;
 const r=await sb.from('eventos').delete().eq('id',String(id)).select('id');
 if(r.error){
  aviso('N\u00e3o foi poss\u00edvel excluir: '+r.error.message);
  console.log('[nuvem] erro ao excluir',id,r.error);
  return;
 }
 if(!r.data||!r.data.length){
  const res=await tratarExclusaoSemEfeito(id,'excluir o evento');
  if(res==='recusado'||res==='erro'){
   naoApaga[String(id)]=true;
   mostrarRelatorioExcl();
  }
  return;
 }
 marcarExcluido(id);
 for(let i=events.length-1;i>=0;i--){
  if(String(events[i].id)===String(id))events.splice(i,1);
 }
 delete ultimoEstado[String(id)];
 delete recusas[String(id)];
 delete aprovados[String(id)];
 gravarLocal();
 fecharModal(acharModal());
 render();
 atualizarSino();
 aviso('Evento exclu\u00eddo.');
}

function acoesAutorRecusado(caixa,id){
 if(!usuario||!perfil||!id)return;
 if(ehSecretaria())return;
 if(donos[String(id)]!==usuario.id)return;
 if(aprovados[String(id)]===true)return;
 const bts=document.createElement('div');
 bts.className='rec-bts';
 bts.innerHTML='<span class="rec-dica">Corrija os campos e clique em Salvar para reenviar, '+
               'ou exclua o evento.</span>'+
               '<button type="button" class="chip rec-excluir">Excluir evento</button>';
 caixa.appendChild(bts);
 bts.querySelector('.rec-excluir').onclick=function(){excluirRecusado(id)};
}




/* ---------- um evento esta pendente? ---------- */
function estaPendente(id){
 const k=String(id);
 if(aprovados[k]===true)return false;
 if(aprovados[k]===false)return true;
 // ainda nao confirmado pelo servidor: se quem criou nao e a Secretaria Geral, sera pendente
 if(!(k in aprovados)){
  if(ehSecretaria())return false;
  return !!usuario;
 }
 return false;
}

/* ---------- evento com data de inicio e termino ---------- */
let _seqPendente=null;

function acharCampoData(m){
 const ids=['fDate','fData','fDia'];
 for(let i=0;i<ids.length;i++){
  const el=document.getElementById(ids[i]);
  if(el)return el;
 }
 const labels=m?m.querySelectorAll('label'):[];
 for(let i=0;i<labels.length;i++){
  const t=semAcento(labels[i].textContent||'').trim();
  if(t.indexOf('data')!==0)continue;
  if(t.indexOf('importante')>=0)continue;
  if(labels[i].htmlFor){
   const el=document.getElementById(labels[i].htmlFor);
   if(el)return el;
  }
  const cx=(labels[i].closest?labels[i].closest('.field'):null)||labels[i].parentElement;
  const el2=cx?cx.querySelector('input'):null;
  if(el2)return el2;
 }
 return m?m.querySelector('input[type=date]'):null;
}

function diasEntre(a,b){
 const d1=new Date(String(a)+'T12:00'), d2=new Date(String(b)+'T12:00');
 if(isNaN(d1)||isNaN(d2))return -1;
 return Math.round((d2-d1)/86400000);
}

function paraTexto(d){
 return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+
        String(d.getDate()).padStart(2,'0');
}

function prepararSequencia(m,id){
 if(!id)_seqPendente=null;
 const antigo=document.getElementById('seqBox');
 if(antigo)antigo.remove();
 const ev=id?events.filter(function(e){return String(e.id)===String(id)})[0]:null;
 const box=document.createElement('div');
 box.id='seqBox';
 box.className='field';

 if(ev&&ev.grupo){
  box.className='field tem-info';
  const irmaos=events.filter(function(e){return e.grupo===ev.grupo})
                     .sort(function(x,y){return String(x.date).localeCompare(String(y.date))});
  const podeMexer2=podeMexer(id);
  let linhas='';
  irmaos.forEach(function(e){
   const d=new Date(String(e.date)+'T12:00');
   const rotulo=isNaN(d)?e.date:d.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'});
   const aqui=(String(e.id)===String(id));
   linhas+='<div class="seq-dia'+(aqui?' atual':'')+'" data-ev="'+e.id+'">'+
    '<span class="sd-data">'+rotulo.replace('.','')+'</span>'+
    '<input type="time" class="sd-hora" value="'+(e.time||'')+'"'+(podeMexer2?'':' disabled')+'>'+
    (podeMexer2?'<button type="button" class="sd-x" title="Remover este dia">&times;</button>':'')+
    '</div>';
  });
  box.innerHTML='<label>Per\u00edodo \u2014 '+irmaos.length+' dia(s)</label>'+
   '<div class="seq-dias">'+linhas+'</div>'+
   '<span class="seq-dica">Ajuste o hor\u00e1rio de cada dia. O \u00d7 remove s\u00f3 aquele dia.</span>'+
   (podeMexer2?'<button type="button" class="chip seq-apagar">Excluir o per\u00edodo inteiro</button>':'');
 }else if(!id&&usuario){
  box.innerHTML='<label>Termina em <span class="seq-opc">(opcional)</span></label>'+
   '<input type="date" id="seqFim">'+
   '<span class="seq-dica" id="seqDica">Deixe em branco para um dia s\u00f3. '+
   'Preenchendo, o evento \u00e9 criado em cada dia do per\u00edodo.</span>';
 }else{
  return;
 }

 const campoDataAlvo=acharCampoData(m);
 const caixaData=campoDataAlvo
  ? ((campoDataAlvo.closest?campoDataAlvo.closest('.field'):null)||campoDataAlvo.parentElement)
  : null;
 if(caixaData&&caixaData.parentElement){
  caixaData.parentElement.insertBefore(box,caixaData.nextSibling);
 }else{
  const destino=m.querySelector('.form-grid')||m;
  destino.appendChild(box);
 }

 const fim=document.getElementById('seqFim');
 if(fim){
  const campoData=acharCampoData(m);
  function conferir(){
   const dica=document.getElementById('seqDica');
   const ini=campoData?campoData.value:'';
   if(!fim.value){
    _seqPendente=null;
    dica.className='seq-dica';
    dica.textContent='Deixe em branco para um dia s\u00f3. Preenchendo, o evento \u00e9 criado em cada dia do per\u00edodo.';
    return;
   }
   if(!ini){
    _seqPendente=null;
    dica.className='seq-dica ruim';
    dica.textContent='Preencha primeiro a data de in\u00edcio do evento.';
    return;
   }
   const n=diasEntre(ini,fim.value);
   if(n<0){
    _seqPendente=null;
    dica.className='seq-dica ruim';
    dica.textContent='A data de t\u00e9rmino n\u00e3o pode ser anterior \u00e0 de in\u00edcio.';
   }else if(n===0){
    _seqPendente=null;
    dica.className='seq-dica';
    dica.textContent='Mesmo dia do in\u00edcio \u2014 ser\u00e1 criado um evento s\u00f3.';
   }else if(n>60){
    _seqPendente=null;
    dica.className='seq-dica ruim';
    dica.textContent='Per\u00edodo muito longo ('+(n+1)+' dias). O limite \u00e9 61 dias.';
   }else{
    _seqPendente={fim:fim.value,quando:Date.now()};
    dica.className='seq-dica bom';
    dica.textContent='Ser\u00e3o criados '+(n+1)+' eventos, um por dia.';
   }
  }
  fim.addEventListener('change',conferir);
  fim.addEventListener('input',conferir);
  if(campoData&&!campoData._ligadoSeq){
   campoData._ligadoSeq=true;
   campoData.addEventListener('change',conferir);
  }
 }
 box.querySelectorAll('.sd-hora').forEach(function(inp){
  inp.addEventListener('change',function(){
   const alvo=inp.closest('.seq-dia').getAttribute('data-ev');
   const e2=events.filter(function(x){return String(x.id)===String(alvo)})[0];
   if(!e2)return;
   e2.time=inp.value;
   gravarLocal();
   if(typeof save==='function')save();
   if(typeof render==='function')render();
   aviso('Hor\u00e1rio do dia atualizado.');
  });
 });
 box.querySelectorAll('.sd-x').forEach(function(bx){
  bx.onclick=function(){
   const alvo=bx.closest('.seq-dia').getAttribute('data-ev');
   const e2=events.filter(function(x){return String(x.id)===String(alvo)})[0];
   if(!e2)return;
   const d=new Date(String(e2.date)+'T12:00');
   const rot=isNaN(d)?e2.date:d.toLocaleDateString('pt-BR');
   if(!confirm('Remover apenas o dia '+rot+' deste evento?'))return;
   excluirDiaDaSerie(alvo);
  };
 });
 const bt=box.querySelector('.seq-apagar');
 if(bt)bt.onclick=function(){excluirSequencia(ev.grupo)};
}

function podeMexer(id){
 if(!usuario||!perfil)return false;
 if(ehSecretaria())return true;
 return donos[String(id)]===usuario.id&&aprovados[String(id)]!==true;
}

function aplicarSequencia(){
 if(!_seqPendente||!_seqPendente.fim)return;
 if(_seqPendente.quando&&(Date.now()-_seqPendente.quando)>120000){
  console.log('[nuvem] periodo expirado, descartado');
  _seqPendente=null;
  return;
 }
 // so age sobre o evento que o formulario acabou de criar; sem isso, nao faz nada
 const alvo=window._idRecemCriado;
 if(!alvo)return;
 let idx=-1;
 for(let i=0;i<events.length;i++){
  if(String(events[i].id)===String(alvo)){idx=i;break}
 }
 if(idx<0)return;
 const base=events[idx];
 if(base.grupo){_seqPendente=null;return}
 const n=diasEntre(base.date,_seqPendente.fim);
 if(n<1||n>60){_seqPendente=null;return}

 const total=n+1;
 const grupo='g'+Date.now()+'-'+Math.random().toString(36).slice(2,6);
 base.grupo=grupo;base.serieTotal=total;base.serieIndice=1;
 base.serieInicio=base.date;base.serieFim=_seqPendente.fim;
 const d0=new Date(String(base.date)+'T12:00');
 for(let k=1;k<total;k++){
  const d=new Date(d0);d.setDate(d.getDate()+k);
  const copia=Object.assign({},base);
  copia.id=String(Date.now()+k*13)+Math.floor(Math.random()*90+10);
  copia.date=paraTexto(d);
  copia.serieIndice=k+1;
  delete copia.autor;delete copia.autorFuncao;delete copia.autorEm;
  events.push(copia);
 }
 _seqPendente=null;
 if(!ehSecretaria()){
  events.forEach(function(e){
   if(e.grupo===grupo&&!(String(e.id) in aprovados))aprovados[String(e.id)]=false;
  });
 }
 gravarLocal();
 if(typeof render==='function')render();
 marcarPendentesNaTela();
 aviso(total+' eventos criados, um por dia do per\u00edodo.');
}



/* ---------- excluir dia unico ou o periodo inteiro ---------- */
function ligarExclusaoSerie(){
 if(typeof deleteEvent!=='function'||deleteEvent._comSerie)return;
 const _orig=deleteEvent;
 const novo=function(){
  const id=(typeof editingId!=='undefined')?editingId:null;
  if(!id)return _orig.apply(null,arguments);
  const ev=events.filter(function(e){return String(e.id)===String(id)})[0];
  if(!ev||!ev.grupo)return _orig.apply(null,arguments);
  const irmaos=events.filter(function(e){return e.grupo===ev.grupo});
  if(irmaos.length<2)return _orig.apply(null,arguments);
  const d=new Date(String(ev.date)+'T12:00');
  const rot=isNaN(d)?ev.date:d.toLocaleDateString('pt-BR');
  const todos=confirm('Este evento tem '+irmaos.length+' dias.\n\n'+
   'OK = excluir os '+irmaos.length+' dias\n'+
   'Cancelar = excluir apenas o dia '+rot);
  if(todos)excluirSequencia(ev.grupo);
  else excluirDiaDaSerie(id);
 };
 novo._comSerie=true;
 deleteEvent=novo;
}

async function excluirDiaDaSerie(id){
 if(!sb)return;
 registrarIntencao(id);
 const r=await sb.from('eventos').delete().eq('id',String(id)).select('id');
 if(r.error){aviso('N\u00e3o foi poss\u00edvel remover o dia: '+r.error.message);return}
 if(!r.data||!r.data.length){
  const res=await tratarExclusaoSemEfeito(id,'remover este dia');
  if(res==='recusado'){mostrarRelatorioExcl();return}
 }
 marcarExcluido(id);
 for(let i=events.length-1;i>=0;i--){
  if(String(events[i].id)===String(id))events.splice(i,1);
 }
 delete ultimoEstado[String(id)];
 // recontar os dias restantes da serie
 const ev=null;
 gravarLocal();
 fecharModal(acharModal());
 render();
 atualizarSino();
 aviso('Dia removido do evento.');
}

async function excluirSequencia(grupo){
 if(!sb||!grupo)return;
 const ids=events.filter(function(e){return e.grupo===grupo}).map(function(e){return String(e.id)});
 if(!ids.length)return;
 if(!confirm('Excluir os '+ids.length+' eventos deste per\u00edodo?'))return;
 const r=await sb.from('eventos').delete().in('id',ids).select('id');
 if(r.error){aviso('N\u00e3o foi poss\u00edvel excluir: '+r.error.message);return}
 const apagados=(r.data||[]).map(function(x){return String(x.id)});
 if(!apagados.length){aviso('O servidor n\u00e3o autorizou excluir o per\u00edodo.');return}
 apagados.forEach(function(k){
  marcarExcluido(k);
  delete ultimoEstado[k];delete recusas[k];delete aprovados[k];
 });
 for(let i=events.length-1;i>=0;i--){
  if(apagados.indexOf(String(events[i].id))>=0)events.splice(i,1);
 }
 gravarLocal();
 fecharModal(acharModal());
 render();
 atualizarSino();
 aviso(apagados.length+' evento(s) exclu\u00eddo(s).');
}


/* ---------- departamento lido direto do formulario ---------- */
function deptoEscolhido(){
 const box=document.getElementById('deptoBox');
 if(box){
  const on=box.querySelector('.dep-op.on');
  if(on)return on.getAttribute('data-d')||'';
 }
 if(_deptoPendente&&_deptoPendente.valor)return _deptoPendente.valor;
 if(ehDepartamento()&&perfil.departamento)return perfil.departamento;
 return '';
}

/* ---------- departamentos ---------- */
const DEPARTAMENTOS=[{n:'UMADESGA',c:'#b8365c'},{n:'SEMEAR',c:'#2c7a2f'},{n:'DENOC',c:'#3a5bbf'},{n:'DEFAD',c:'#9c5636'},{n:'DEPIN',c:'#7d6a20'},{n:'DEMAD',c:'#0d8074'},{n:'DE3id',c:'#7d4bb0'},{n:'DEFAM',c:'#a3299b'},{n:'DENEC',c:'#1e5f96'},{n:'DIRETORIA',c:'#3f4a50'},{n:'UNIFICADO',c:'#4f751a'}];
let deptoFiltro='', _deptoPendente=null;

function corDepto(n){
 const d=DEPARTAMENTOS.filter(function(x){return x.n===n})[0];
 return d?d.c:'#5f7883';
}

/* --- escolha no formulario --- */
function prepararDepto(m,id){
 const antigo=document.getElementById('deptoBox');
 if(antigo)antigo.remove();
 const ev=id?events.filter(function(e){return String(e.id)===String(id)})[0]:null;
 let atual=(ev&&ev.departamento)?ev.departamento:'';
 const livre=!m.querySelector('input[disabled]')&&!!usuario;

 if(ehDepartamento()&&perfil.departamento){
  if(!id&&!atual)atual=perfil.departamento;
  if(atual!==perfil.departamento)atual=perfil.departamento;
  _deptoPendente={alvo:id||null,valor:perfil.departamento};
 }
 const box=document.createElement('div');
 box.id='deptoBox';
 box.className='field';
 let html='<label>Departamento</label><div class="dep-opcoes">';
 html+='<button type="button" class="dep-op'+(atual===''?' on':'')+'" data-d="">Nenhum</button>';
 DEPARTAMENTOS.forEach(function(d){
  const on=(atual===d.n);
  html+='<button type="button" class="dep-op'+(on?' on':'')+'" data-d="'+d.n+'" '+
        'style="--dc:'+d.c+'">'+d.n+'</button>';
 });
 html+='</div>';
 if(!livre)html+='<span class="dep-dica">Somente leitura.</span>';
 box.innerHTML=html;

 const destino=m.querySelector('.form-grid')||m;
 destino.appendChild(box);

 if(!livre||ehDepartamento()){
  box.querySelectorAll('.dep-op').forEach(function(b){
   b.disabled=true;
   if(ehDepartamento()&&b.getAttribute('data-d')!==perfil.departamento)b.style.display='none';
  });
  return;
 }
 box.querySelectorAll('.dep-op').forEach(function(b){
  b.onclick=function(){
   box.querySelectorAll('.dep-op').forEach(function(x){x.classList.remove('on')});
   b.classList.add('on');
   _deptoPendente={alvo:id||null,valor:b.getAttribute('data-d')};
   if(id){
    const ev2=events.filter(function(e){return String(e.id)===String(id)})[0];
    if(ev2){
     const v=b.getAttribute('data-d');
     if(v)ev2.departamento=v;else delete ev2.departamento;
    }
   }
  };
 });
}

function aplicarDeptoPendente(){
 if(!_deptoPendente)return;
 // eventos novos ja recebem o departamento no proprio formulario.
 // aqui so tratamos edicao de evento existente, com alvo conhecido.
 const alvoDep=_deptoPendente.alvo;
 if(!alvoDep){_deptoPendente=null;return}
 let idx=-1;
 for(let i=0;i<events.length;i++){
  if(String(events[i].id)===String(alvoDep)){idx=i;break}
 }
 if(idx<0)return;
 const v=_deptoPendente.valor;
 if(v)events[idx].departamento=v;
 else delete events[idx].departamento;
 _deptoPendente=null;
 gravarLocal();
}

/* --- etiquetas nos cards --- */
function aplicarTagsDepto(){
 const cards=document.querySelectorAll('.month-event,.event,.list-item,[onclick*="openModal"]');
 for(let i=0;i<cards.length;i++){
  const el=cards[i];
  const id=idDoCard(el);
  const velha=el.querySelector('.dep-tag');
  if(velha)velha.remove();
  if(!id)continue;
  const ev=events.filter(function(e){return String(e.id)===String(id)})[0];
  if(!ev||!ev.departamento)continue;
  const t=document.createElement('span');
  t.className='dep-tag';
  t.style.background=corDepto(ev.departamento);
  t.textContent=ev.departamento;
  el.appendChild(t);
 }
}

/* --- legenda na barra lateral, so com o que existe --- */
function montarLegendaDepto(){
 const lateral=document.querySelector('.legend')||document.querySelector('.sidebar');
 if(!lateral)return;
 let cx=document.getElementById('deptoLegenda');
 if(!cx){
  const t=document.createElement('h4');
  t.id='deptoTitulo';
  t.style.marginTop='16px';
  t.textContent='DEPARTAMENTOS';
  cx=document.createElement('div');
  cx.id='deptoLegenda';
  cx.className='chips';
  const v=document.getElementById('versaoAgenda');
  if(v){lateral.insertBefore(t,v);lateral.insertBefore(cx,v)}
  else{lateral.appendChild(t);lateral.appendChild(cx)}
 }
 const usados=[];
 events.forEach(function(e){
  if(e.departamento&&usados.indexOf(e.departamento)<0)usados.push(e.departamento);
 });
 usados.sort(function(a,b){
  const ia=DEPARTAMENTOS.findIndex(function(x){return x.n===a});
  const ib=DEPARTAMENTOS.findIndex(function(x){return x.n===b});
  return ia-ib;
 });
 const titulo=document.getElementById('deptoTitulo');
 if(!usados.length){
  cx.innerHTML='';
  if(titulo)titulo.style.display='none';
  cx.style.display='none';
  return;
 }
 if(titulo)titulo.style.display='';
 cx.style.display='';
 let html='<button type="button" class="chip dep-chip'+(deptoFiltro===''?' on':'')+'" data-d="">Todos</button>';
 usados.forEach(function(n){
  const on=(deptoFiltro===n);
  html+='<button type="button" class="chip dep-chip'+(on?' on':'')+'" data-d="'+n+'" '+
        'style="--dc:'+corDepto(n)+'">'+n+'</button>';
 });
 if(cx.innerHTML!==html){
  cx.innerHTML=html;
  cx.querySelectorAll('.dep-chip').forEach(function(b){
   b.onclick=function(){
    deptoFiltro=b.getAttribute('data-d');
    if(typeof render==='function')render();
   };
  });
 }
}

function ligarFiltroDepto(){
 try{
  if(typeof filtered!=='function'||filtered._comDepto)return;
  const _f=filtered;
  const novo=function(){
   let arr=_f.apply(null,arguments);
   if(deptoFiltro)arr=arr.filter(function(e){return e.departamento===deptoFiltro});
   return arr;
  };
  novo._comDepto=true;
  filtered=novo;
 }catch(e){console.log('nao foi possivel ligar o filtro de departamento:',e.message)}
}

ligarFiltroDepto();
ligarFiltroMesNoFiltered();
ligarLogoPortal();
marcarVersao();
function montarControles(){
 try{ajustarTitulo();ligarTituloMes();montarSeletorAno();montarFiltroMes();
     garantirAmbito();aplicarClasseAmbito();aplicarTagsDepto();montarLegendaDepto();
     corrigirFaixaMes()}catch(e){}
}
carregarFontes();
montarControles();
montarBotaoAno();
montarBotaoMenu();
montarVoltaPortal();
setTimeout(function(){montarBlocosRecolhiveis();esconderCategorias()},600);
vigiarTema();
setTimeout(montarControles,350);
setTimeout(montarControles,1400);
setTimeout(montarBotaoMenu,900);
setTimeout(ligarExclusaoSerie,1100);
setTimeout(montarVoltaPortal,1000);
setTimeout(montarBotaoAno,1100);
setTimeout(function(){montarBlocosRecolhiveis();esconderCategorias()},1300);
setTimeout(function(){montarBlocosRecolhiveis();esconderCategorias()},2200);
setTimeout(ligarLogoPortal,400);
setTimeout(ligarLogoPortal,1500);

/* ---------- ambitos permitidos por perfil ---------- */
function ambitosPermitidos(){
 if(!perfil)return null;
 if(perfil.papel==='departamento')return ['Campo'];
 if(perfil.papel==='secretario_congr')return [AMBITO_NOVO];
 if(perfil.papel==='secretario')return ['Setor',AMBITO_NOVO];
 return null;
}

function limitarAmbito(m,novo){
 const sel=document.getElementById('fScope');
 if(!sel)return;
 const ok=ambitosPermitidos();
 if(!ok)return;
 const atual=sel.value;
 let html='';
 ok.forEach(function(p){html+='<option value="'+p+'">'+p+'</option>'});
 sel.innerHTML=html;
 sel.disabled=false;
 if(atual&&ok.indexOf(atual)>=0&&!novo)sel.value=atual;
 else sel.value=ok[0];
 if(ok.length===1){
  sel.classList.add('campo-travado');
  sel.setAttribute('data-travado','1');
 }
}


/* ---------- abrir painel indicado pelo endereco ---------- */
function abrirPainelPorURL(){
 let p=null;
 try{p=new URLSearchParams(location.search).get('painel')}catch(e){}
 if(!p)return;
 try{history.replaceState({},'',location.pathname)}catch(e){}
 if(!usuario)return;
 setTimeout(function(){
  if(p==='aprovacoes'&&ehSecretaria())abrirAprovacoes();
  else if(p==='notificacoes')abrirNotificacoes();
 },600);
}


/* ---------- expiracao por inatividade ---------- */
const INATIVIDADE_MIN=30, AVISO_ANTES_MIN=2;
const CHAVE_ATIV='ieadesga_ultima_atividade';
let _ultMarca=0,_avisouInat=false;

function marcarAtividade(){
 const agora=Date.now();
 if(agora-_ultMarca<5000)return;
 _ultMarca=agora;_avisouInat=false;
 try{(_origSet||localStorage.setItem.bind(localStorage))(CHAVE_ATIV,String(agora))}catch(e){}
}
['mousedown','keydown','scroll','touchstart','click','mousemove'].forEach(function(ev){
 document.addEventListener(ev,marcarAtividade,{passive:true});
});

async function encerrarPorInatividade(){
 try{localStorage.removeItem(CHAVE_ATIV)}catch(e){}
 if(sb)await sb.auth.signOut();
 aviso('Sess\u00e3o encerrada por inatividade. Voltando para a Secretaria...');
 setTimeout(function(){location.href='index.html'},1500);
}

function conferirInatividade(){
 if(!usuario)return;
 let t=0;
 try{t=Number(localStorage.getItem(CHAVE_ATIV)||0)}catch(e){}
 if(!t){marcarAtividade();return}
 const min=(Date.now()-t)/60000;
 if(min>=INATIVIDADE_MIN)encerrarPorInatividade();
 else if(min>=INATIVIDADE_MIN-AVISO_ANTES_MIN&&!_avisouInat){
  _avisouInat=true;
  aviso('Sua sess\u00e3o encerra em 2 minutos por inatividade. Mexa na tela para continuar.');
 }
}
setInterval(conferirInatividade,20000);

/* ---------- v135: relatorio com periodo (ano, mes ou proximos) + calendario anual ---------- */
function hojeIso(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

function resumoFiltros(){
 const v=function(id){const el=document.getElementById(id);return el?el.value:''};
 const q=v('search').trim();
 return [v('categoryFilter'),v('scopeFilter'),v('setorFilter'),v('locationFilter'),
         (typeof deptoFiltro!=='undefined'&&deptoFiltro)?'Departamento '+deptoFiltro:'',
         q?'"'+q+'"':''].filter(Boolean).join(' - ');
}

function abrirRelatorio(){
 if(document.getElementById('telaRel'))return;
 const anoBase=anoVisivel(), mesBase=mesVisivel(), hoje=new Date().getFullYear();
 const anos=new Set([hoje-1,hoje,hoje+1,anoBase]);
 events.forEach(function(e){const a=parseInt(String(e.date||'').slice(0,4),10);if(a)anos.add(a)});
 const listaAnos=Array.from(anos).sort();
 const filtros=resumoFiltros();
 const bg=document.createElement('div');
 bg.id='telaRel';
 bg.innerHTML='<div class="cf-card">'+
  '<div class="cf-topo"><h3>Baixar relatório</h3><button type="button" class="chip" id="relX">Fechar</button></div>'+
  '<label class="rel-rot">Período</label>'+
  '<div class="rel-opcoes">'+
   '<label><input type="radio" name="relPer" value="ano" checked> Ano inteiro</label>'+
   '<label><input type="radio" name="relPer" value="mes"> Um mês</label>'+
   '<label><input type="radio" name="relPer" value="proximos"> Próximos eventos</label>'+
  '</div>'+
  '<div class="rel-linha" id="relDatas">'+
   '<select id="relAno" class="select">'+listaAnos.map(function(a){return '<option'+(a===anoBase?' selected':'')+'>'+a+'</option>'}).join('')+'</select>'+
   '<select id="relMes" class="select" style="display:none">'+MESES.map(function(m,i){return '<option value="'+i+'"'+(i===mesBase?' selected':'')+'>'+m+'</option>'}).join('')+'</select>'+
  '</div>'+
  '<label class="rel-check"><input type="checkbox" id="relCal" checked> Baixar também a imagem do calendário anual</label>'+
  '<p class="rel-nota">Filtros da barra lateral que entram no relatório: <b>'+(filtros||'nenhum (todos os eventos)')+'</b>.</p>'+
  '<div class="rel-bts"><button type="button" class="btn primary" id="relOk">Baixar</button></div>'+
 '</div>';
 document.body.appendChild(bg);
 function per(){return bg.querySelector('input[name=relPer]:checked').value}
 function ajustar(){
  const p=per();
  document.getElementById('relDatas').style.display=(p==='proximos')?'none':'';
  document.getElementById('relMes').style.display=(p==='mes')?'':'none';
 }
 bg.querySelectorAll('input[name=relPer]').forEach(function(r){r.addEventListener('change',ajustar)});
 document.getElementById('relX').onclick=function(){bg.remove()};
 bg.addEventListener('click',function(e){if(e.target===bg)bg.remove()});
 document.getElementById('relOk').onclick=async function(ev){
  const p=per(), ano=parseInt(document.getElementById('relAno').value,10),
        mes=parseInt(document.getElementById('relMes').value,10),
        comCal=document.getElementById('relCal').checked;
  ev.currentTarget.disabled=true;ev.currentTarget.textContent='Gerando...';
  const ok=await gerarRelatorio({periodo:p,ano:ano,mes:mes,calendario:comCal});
  if(ok)bg.remove();
  else{ev.currentTarget.disabled=false;ev.currentTarget.textContent='Baixar'}
 };
}

function rotuloPeriodo(o){
 if(o.periodo==='mes')return MESES[o.mes]+' de '+o.ano;
 if(o.periodo==='proximos')return 'Próximos eventos (a partir de '+new Date().toLocaleDateString('pt-BR')+')';
 return 'Ano de '+o.ano;
}

async function gerarRelatorio(o){
 const hoje=hojeIso();
 const lista=filtered().filter(function(e){
  const d=String(e.date||'');
  if(o.periodo==='mes')return d.slice(0,7)===o.ano+'-'+String(o.mes+1).padStart(2,'0');
  if(o.periodo==='proximos')return d>=hoje;
  return d.slice(0,4)===String(o.ano);
 });
 if(!lista.length){aviso('Nenhum evento neste período com os filtros escolhidos.');return false}
 try{await carregarJsPDF()}catch(e){aviso('Sem internet para gerar o PDF. Tente de novo.');return false}
 const periodo=rotuloPeriodo(o), filtros=resumoFiltros();
 const anosCal=o.periodo==='proximos'
  ? Array.from(new Set(lista.map(function(e){return parseInt(String(e.date).slice(0,4),10)}))).sort()
  : [o.ano];
 const telas=o.calendario?anosCal.map(function(a){return {ano:a,cv:desenharCalendarioAno(a,lista,periodo,filtros)}}):[];

 const {jsPDF}=window.jspdf;
 const doc=new jsPDF({unit:'mm',format:'a4'});
 const M=15,FIM=278;let y=0;
 function cab(){
  doc.setDrawColor(11,79,108);doc.setLineWidth(0.8);doc.line(M,53,195,53);doc.setLineWidth(0.2);
  try{const img=document.querySelector('.brand img');if(img&&img.src)doc.addImage(img.src,'PNG',77.5,10,55,30)}catch(err){}
  doc.setTextColor(11,79,108);doc.setFont('helvetica','bold');doc.setFontSize(14);
  doc.text('Agenda Anual IEADESGA',105,48,{align:'center'});
  doc.setTextColor(0,0,0);y=62;
 }
 cab();
 doc.setFont('helvetica','bold');doc.setFontSize(12);doc.setTextColor(11,79,108);
 doc.text(periodo,M,y);y+=6;
 const qtdPend=lista.filter(function(e){return aprovados[String(e.id)]===false}).length;
 doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(110);
 const linha=doc.splitTextToSize(lista.length+' evento(s)'+(qtdPend?'  |  '+qtdPend+' aguardando aprovacao':'')+
  (filtros?'  |  Filtros: '+filtros:'')+'  |  Gerado em '+new Date().toLocaleDateString('pt-BR'),180);
 doc.text(linha,M,y);y+=linha.length*3.8+5;
 const g={};lista.forEach(function(e){(g[e.date]=g[e.date]||[]).push(e)});
 Object.keys(g).sort().forEach(function(dia){
  if(y>FIM-20){doc.addPage();cab()}
  const d=new Date(dia+'T12:00');
  let nome=d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long',year:'numeric'});
  nome=nome.charAt(0).toUpperCase()+nome.slice(1);
  doc.setFillColor(240,244,243);doc.rect(M,y-4,180,7,'F');
  doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(11,79,108);
  doc.text(nome,M+2,y+1);y+=10;
  g[dia].forEach(function(e){
   if(y>FIM){doc.addPage();cab()}
   doc.setTextColor(0);doc.setFont('helvetica','bold');doc.setFontSize(9.5);
   doc.text(String(e.time||''),M+2,y);
   const t=doc.splitTextToSize(String(e.title||''),140);doc.text(t,M+18,y);y+=t.length*4.5;
   if(aprovados[String(e.id)]===false){
    doc.setFont('helvetica','bold');doc.setFontSize(7.5);doc.setTextColor(160,77,22);
    doc.text('AGUARDANDO APROVACAO',M+18,y);y+=4;
   }
   const meta=[e.setor||'Sede',e.scope||'Setor',e.departamento||'',e.location].filter(Boolean).join(' - ');
   doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(110);
   const m=doc.splitTextToSize(meta,140);doc.text(m,M+18,y);y+=m.length*3.8;
   if(e.description){const ds=doc.splitTextToSize(String(e.description),140);doc.text(ds,M+18,y);y+=ds.length*3.8}
   y+=3;doc.setDrawColor(229);doc.line(M+2,y-1.5,195,y-1.5);
  });
  y+=4;
 });
 telas.forEach(function(t){
  doc.addPage('a4','landscape');
  const w=277,h=w*t.cv.height/t.cv.width;
  doc.addImage(t.cv.toDataURL('image/jpeg',0.92),'JPEG',10,Math.max(8,(210-h)/2),w,Math.min(h,194));
 });
 const sufixo=o.periodo==='mes'?o.ano+'-'+String(o.mes+1).padStart(2,'0'):o.periodo==='proximos'?'proximos-'+hoje:String(o.ano);
 doc.save('Agenda-IEADESGA-'+sufixo+'.pdf');
 telas.forEach(function(t,i){
  setTimeout(function(){
   t.cv.toBlob(function(b){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(b);
    a.download='Calendario-IEADESGA-'+(o.periodo==='mes'?sufixo:t.ano)+'.png';
    document.body.appendChild(a);a.click();a.remove();
   },'image/png');
  },900*(i+1));
 });
 aviso(o.calendario?'Relatório e calendário salvos na pasta Downloads.':'Relatório salvo na pasta Downloads.','info');
 return true;
}

function desenharCalendarioAno(ano,lista,periodo,filtros){
 const W=1800,H=1300,MG=50,GX=30,GY=28,TOPO=200;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const c=cv.getContext('2d');
 c.fillStyle='#ffffff';c.fillRect(0,0,W,H);
 const fonte='"Segoe UI",Inter,Arial,sans-serif';
 try{
  const img=document.querySelector('.brand img');
  if(img&&img.naturalWidth){const h=120,w=h*img.naturalWidth/img.naturalHeight;c.drawImage(img,MG,40,w,h)}
 }catch(e){}
 c.textAlign='center';c.fillStyle='#0b2d3d';
 c.font='700 52px Georgia,serif';c.fillText('Calendário '+ano,W/2,95);
 c.font='500 24px '+fonte;c.fillStyle='#5f7883';
 c.fillText(periodo+(filtros?'  •  '+filtros:''),W/2,138);
 const porDia={};
 lista.forEach(function(e){const d=String(e.date||'');if(d.slice(0,4)===String(ano))(porDia[d]=porDia[d]||[]).push(e)});
 c.font='500 20px '+fonte;
 c.fillText(Object.keys(porDia).length+' dia(s) com evento',W/2,172);
 const BW=(W-2*MG-3*GX)/4, CW=BW/7, CH=42, BH=40+30+6*CH;
 const ordem=['Campo','Setor',AMBITO_NOVO];
 for(let m=0;m<12;m++){
  const bx=MG+(m%4)*(BW+GX), by=TOPO+Math.floor(m/4)*(BH+GY);
  c.textAlign='left';c.fillStyle='#0b4f6c';c.font='700 26px '+fonte;
  c.fillText(MESES[m],bx+4,by+28);
  c.textAlign='center';c.font='700 17px '+fonte;c.fillStyle='#9fb0b7';
  ['D','S','T','Q','Q','S','S'].forEach(function(d,i){c.fillText(d,bx+i*CW+CW/2,by+60)});
  const prim=new Date(ano,m,1).getDay(), ult=new Date(ano,m+1,0).getDate();
  for(let dia=1;dia<=ult;dia++){
   const pos=prim+dia-1, col=pos%7, lin=Math.floor(pos/7);
   const x=bx+col*CW, yy=by+70+lin*CH;
   const iso=ano+'-'+String(m+1).padStart(2,'0')+'-'+String(dia).padStart(2,'0');
   const evs=porDia[iso];
   let corTexto='#8a9aa2', peso='500';
   if(evs){
    const ambs=[];evs.forEach(function(e){const a=e.scope||'Setor';if(ambs.indexOf(a)<0)ambs.push(a)});
    ambs.sort(function(a,b){return ordem.indexOf(a)-ordem.indexOf(b)});
    const fx=x+3,fy=yy+3,fw=CW-6,fh=CH-6;
    c.save();c.beginPath();
    if(c.roundRect)c.roundRect(fx,fy,fw,fh,7);else c.rect(fx,fy,fw,fh);
    c.clip();
    ambs.forEach(function(a,i){
     c.fillStyle=(TINTA_AMBITO[a]||TINTA_AMBITO['Setor']).fundo;
     c.fillRect(fx+i*fw/ambs.length,fy,fw/ambs.length+1,fh);
    });
    c.restore();
    if(evs.some(function(e){return estaPendente(e.id)})){
     c.save();c.setLineDash([6,4]);c.strokeStyle='#c08a2e';c.lineWidth=2.5;
     c.beginPath();if(c.roundRect)c.roundRect(fx+1,fy+1,fw-2,fh-2,7);else c.rect(fx+1,fy+1,fw-2,fh-2);c.stroke();c.restore();
    }
    corTexto=(TINTA_AMBITO[ambs[0]]||TINTA_AMBITO['Setor']).texto;peso='700';
   }
   c.fillStyle=corTexto;c.font=peso+' 19px '+fonte;
   c.fillText(String(dia),x+CW/2,yy+CH/2+7);
  }
 }
 let lx=MG, ly=H-48;
 c.textAlign='left';c.font='500 21px '+fonte;
 [['Campo',TINTA_AMBITO['Campo'].fundo],['Setor',TINTA_AMBITO['Setor'].fundo],['Congregação',TINTA_AMBITO[AMBITO_NOVO].fundo]].forEach(function(p){
  c.fillStyle=p[1];c.fillRect(lx,ly-18,24,24);c.fillStyle='#3c4a52';c.fillText(p[0],lx+34,ly);lx+=c.measureText(p[0]).width+70;
 });
 c.save();c.setLineDash([6,4]);c.strokeStyle='#c08a2e';c.lineWidth=2.5;c.strokeRect(lx,ly-18,24,24);c.restore();
 c.fillStyle='#3c4a52';c.fillText('aguardando aprovação',lx+34,ly);
 c.textAlign='right';c.fillStyle='#9aa9b0';c.font='400 18px '+fonte;
 c.fillText('Gerado em '+new Date().toLocaleDateString('pt-BR'),W-MG,ly);
 return cv;
}

try{printPDF=abrirRelatorio}catch(e){console.log('nao foi possivel trocar o botao de baixar:',e.message)}
(function(){var st=document.createElement('style');st.textContent=[
'#telaRel{position:fixed;inset:0;z-index:9300;background:rgba(8,16,21,.72);display:flex;align-items:center;justify-content:center;padding:16px}',
'#telaRel .cf-card{background:#fff;color:#1f2933;width:100%;max-width:440px;border-radius:12px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.32)}',
'#telaRel .cf-topo{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}',
'#telaRel h3{margin:0;font-size:16px;color:#0b4f6c}',
'#telaRel .rel-rot{display:block;font-size:11px;font-weight:700;color:#6b7280;margin-bottom:6px;letter-spacing:.3px}',
'#telaRel .rel-opcoes{display:flex;flex-wrap:wrap;gap:6px 16px;margin-bottom:12px;font-size:13.5px}',
'#telaRel .rel-opcoes label,#telaRel .rel-check{display:flex;align-items:center;gap:6px;cursor:pointer}',
'#telaRel .rel-linha{display:flex;gap:8px;margin-bottom:12px}',
'#telaRel .rel-linha .select{flex:1}',
'#telaRel .rel-check{font-size:13px;margin-bottom:10px}',
'#telaRel .rel-nota{font-size:11.5px;color:#6b7280;line-height:1.5;margin:0 0 14px;border-top:1px solid #eef2f1;padding-top:10px}',
'#telaRel .rel-bts{display:flex;justify-content:flex-end}',
'body.somente-leitura #telaRel .btn.primary,body.somente-leitura #telaCoop .btn.primary{display:inline-block!important}',
'body[data-tema="dark"] #telaRel .cf-card{background:#18232a;color:#e6edf0}',
'body[data-tema="dark"] #telaRel h3{color:#7fd4e8}',
'body[data-tema="dark"] #telaRel .rel-nota,body[data-tema="dark"] #telaRel .rel-rot{color:#93a4ad;border-top-color:#24313a}'
].join('\n');document.head.appendChild(st);})();

/* ---------- v136: visao "Ano completo" (caderno): os 12 meses um abaixo do outro ---------- */
const CHAVE_VISAO='ieadesga_visao';
const DIAS_CAD=['DOMINGO','SEGUNDA','TERÇA','QUARTA','QUINTA','SEXTA','SÁBADO'];
let _cadRolou=null;

function ehCaderno(){const v=document.getElementById('viewSelect');return !!v&&v.value==='caderno'}

function corEventoCad(e){
 if(e.departamento){const c=corDepto(e.departamento);return {fundo:c+'2b',texto:c}}
 const t=TINTA_AMBITO[e.scope||'Setor']||TINTA_AMBITO['Setor'];
 return {fundo:t.fundo,texto:t.texto};
}

function celulaCad(iso,pos,evs,hoje,esc){
 const cls=[(pos%7===0)?'dom':'',iso===hoje?'hoje':'',evs.length?'tem':''].filter(Boolean).join(' ');
 let h='<td class="'+cls+'"'+(usuario?' onclick="openModal(null,\''+iso+'\')"':'')+'><div class="cad-dia">'+parseInt(iso.slice(8),10)+'</div>';
 evs.forEach(function(e){
  // v137: mesmo cartao da visao Mes (cor da categoria, faixa do ambito, etiqueta do departamento)
  const cor=(typeof colors==='object'&&colors)?(colors[e.category]||''):'';
  const amb=(e.scope||'Setor')==='Campo'?'s-campo':'s-setor';
  h+='<div class="month-event '+cor+' '+amb+'" onclick="event.stopPropagation();openModal(\''+e.id+'\')">'+
   '<b>'+esc(e.time)+'</b>'+esc(e.title)+'</div>';
 });
 return h+'</td>';
}

function isoDe(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

function cabTabelaCad(){
 return '<table class="cad-tab"><thead><tr>'+DIAS_CAD.map(function(d,i){return '<th'+(i===0?' class="dom"':'')+'>'+d+'</th>'}).join('')+'</tr></thead><tbody>';
}

function mesCad(ano,m,porDia,hoje,esc){
 const prim=new Date(ano,m,1).getDay(), ult=new Date(ano,m+1,0).getDate();
 let html='<section class="cad-mes" id="cadMes'+m+'"><div class="cad-faixa">'+MESES[m].toUpperCase()+' DE '+ano+'</div>'+cabTabelaCad()+'<tr>';
 let pos=0;
 for(let k=0;k<prim;k++){html+='<td class="fora"></td>';pos++}
 for(let dia=1;dia<=ult;dia++){
  if(pos>0&&pos%7===0)html+='</tr><tr>';
  const iso=ano+'-'+String(m+1).padStart(2,'0')+'-'+String(dia).padStart(2,'0');
  html+=celulaCad(iso,pos,porDia[iso]||[],hoje,esc);pos++;
 }
 while(pos%7!==0){html+='<td class="fora"></td>';pos++}
 return html+'</tr></tbody></table></section>';
}

// v138: Ano completo, Mes e Semana usam o mesmo desenho
function renderCaderno(visao){
 visao=visao||'caderno';
 const cal=document.getElementById('calendar');
 if(!cal)return;
 const ano=currentDate.getFullYear(), m=currentDate.getMonth();
 const hoje=hojeIso();
 const porDia={};
 filtered().forEach(function(e){const d=String(e.date||'');(porDia[d]=porDia[d]||[]).push(e)});
 const esc=function(x){return escapeHtml(String(x==null?'':x))};
 let html;
 if(visao==='month'){
  html='<div class="calendar-head cad-topo"><h2>'+MESES[m]+' de '+ano+'</h2></div>'+
   '<div class="cad-livro">'+mesCad(ano,m,porDia,hoje,esc)+'</div>';
 }else if(visao==='week'){
  const ini=new Date(currentDate);ini.setDate(ini.getDate()-ini.getDay());ini.setHours(12,0,0,0);
  const fim=new Date(ini);fim.setDate(ini.getDate()+6);
  const titulo=ini.getDate()+(ini.getMonth()!==fim.getMonth()?' de '+MESES[ini.getMonth()].toLowerCase():'')+
   (ini.getFullYear()!==fim.getFullYear()?' de '+ini.getFullYear():'')+
   ' a '+fim.getDate()+' de '+MESES[fim.getMonth()].toLowerCase()+' de '+fim.getFullYear();
  html='<div class="calendar-head cad-topo"><h2>'+titulo.charAt(0).toUpperCase()+titulo.slice(1)+'</h2></div>'+
   '<div class="cad-livro"><section class="cad-mes cad-semana"><div class="cad-faixa">SEMANA DE '+titulo.toUpperCase()+'</div>'+cabTabelaCad()+'<tr>';
  for(let k=0;k<7;k++){const d=new Date(ini);d.setDate(ini.getDate()+k);const iso=isoDe(d);html+=celulaCad(iso,k,porDia[iso]||[],hoje,esc)}
  html+='</tr></tbody></table></section></div>';
 }else{
  html='<div class="calendar-head cad-topo"><h2>Agenda '+ano+'</h2>'+
   '<div class="cad-atalhos">'+MESES.map(function(x,i){return '<button type="button" class="cad-atalho" data-m="'+i+'">'+x.slice(0,3)+'</button>'}).join('')+'</div></div>';
  html+='<div class="cad-livro">';
  for(let k=0;k<12;k++)html+=mesCad(ano,k,porDia,hoje,esc);
  html+='</div>';
 }
 cal.innerHTML=html;
 cal.querySelectorAll('.cad-atalho').forEach(function(b){
  b.onclick=function(){irParaMesCaderno(parseInt(b.getAttribute('data-m'),10))};
 });
 if(visao==='caderno'&&_cadRolou!==ano){
  _cadRolou=ano;
  const agora=new Date();
  if(agora.getFullYear()===ano&&agora.getMonth()>0)setTimeout(function(){irParaMesCaderno(agora.getMonth(),true)},60);
 }
}

function irParaMesCaderno(m,instantaneo){
 const alvo=document.getElementById('cadMes'+m);
 if(!alvo)return;
 const cab=document.getElementById('cabecalhoFixo');
 const folga=(cab&&getComputedStyle(cab).position==='sticky')?cab.offsetHeight+12:70;
 const y=alvo.getBoundingClientRect().top+window.pageYOffset-folga;
 const main=document.querySelector('.main');
 if(main&&main.scrollHeight>main.clientHeight+5&&getComputedStyle(main).overflowY!=='visible'){
  main.scrollTo({top:alvo.offsetTop-10,behavior:instantaneo?'auto':'smooth'});
 }
 window.scrollTo({top:y,behavior:instantaneo?'auto':'smooth'});
}

(function ligarCaderno(){
 try{
  const sel=document.getElementById('viewSelect');
  if(sel&&!sel.querySelector('option[value=caderno]')){
   const o=document.createElement('option');o.value='caderno';o.textContent='Ano completo';
   sel.insertBefore(o,sel.firstChild);
   sel.addEventListener('change',function(){try{(_origSet||localStorage.setItem.bind(localStorage))(CHAVE_VISAO,sel.value)}catch(e){}});
  }
  const nav=document.querySelector('.sidebar .nav');
  if(nav&&!document.getElementById('navCaderno')){
   const b=document.createElement('button');
   b.id='navCaderno';b.textContent='📖 Ano completo';
   b.onclick=function(){setView('caderno',b);try{(_origSet||localStorage.setItem.bind(localStorage))(CHAVE_VISAO,'caderno')}catch(e){}};
   nav.insertBefore(b,nav.firstChild);
  }
  const _rBase=render;
  render=function(){
   const vs=document.getElementById('viewSelect'), v=vs?vs.value:'';
   if(v==='caderno'||v==='month'||v==='week'){
    if(typeof updateLocations==='function')updateLocations();
    renderCaderno(v);
    return;
   }
   return _rBase.apply(null,arguments);
  };
  const _mw=moveWeek;
  moveWeek=function(n){
   if(ehCaderno()){currentDate.setFullYear(currentDate.getFullYear()+(n>0?1:-1));render();return}
   const vs=document.getElementById('viewSelect');
   if(vs&&vs.value==='month'){currentDate.setDate(1);currentDate.setMonth(currentDate.getMonth()+(n>0?1:-1));render();return}
   return _mw.apply(null,arguments);
  };
  const _irMes=irParaMes;
  irParaMes=function(alvo){
   if(ehCaderno()){fecharSeletorMes();irParaMesCaderno(alvo);return}
   return _irMes.apply(null,arguments);
  };
  let pref=null;
  try{pref=localStorage.getItem(CHAVE_VISAO)}catch(e){}
  const inicial=pref||'caderno';
  const btNav=inicial==='caderno'?document.getElementById('navCaderno'):null;
  setView(inicial,btNav||undefined);
 }catch(e){console.log('nao foi possivel ligar a visao Ano completo:',e.message)}
})();

(function(){var st=document.createElement('style');st.textContent=[
'.cad-topo{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
'.cad-atalhos{display:flex;flex-wrap:wrap;gap:4px}',
'.cad-atalho{font:inherit;font-size:11px;font-weight:600;padding:4px 8px;border:1px solid #cfdad7;border-radius:6px;background:#fff;color:#0b4f6c;cursor:pointer}',
'.cad-atalho:hover{border-color:#0b4f6c}',
'.cad-livro{padding:10px;display:flex;flex-direction:column;gap:18px}',
'.cad-mes{border:1.5px solid #16303c;background:#fff;scroll-margin-top:70px}',
'.cad-faixa{background:linear-gradient(90deg,#0d7f9e,#5fc0b5 55%,#7fd18f);color:#0b2d3d;font-weight:800;letter-spacing:.06em;text-align:center;padding:6px 4px;font-size:15px}',
'.cad-tab{width:100%;border-collapse:collapse;table-layout:fixed}',
'.cad-tab th{background:#dfe7ea;color:#3c4a52;font-size:10.5px;font-weight:700;padding:4px 2px;border:1px solid #9fb0b7}',
'.cad-tab th.dom{color:#c0392b}',
'.cad-tab td{vertical-align:top;border:1px dashed #9fb0b7;height:86px;padding:2px 3px 4px;font-size:10.5px;line-height:1.3;cursor:default;overflow:hidden;word-wrap:break-word}',
'.cad-tab td[onclick]{cursor:pointer}',
'.cad-semana .cad-tab td{height:170px}',
'.cad-tab td.fora{background:#eef2f1}',
'.cad-tab td.dom{background:#f6f8f8}',
'.cad-dia{text-align:right;font-weight:800;font-size:11.5px;color:#16303c}',
'.cad-tab td.dom .cad-dia{color:#c0392b}',
'.cad-tab td.hoje{outline:2.5px solid #47734b;outline-offset:-2px}',
'.cad-tab td.hoje .cad-dia{color:#47734b}',
'.cad-tab .month-event{margin-top:3px;white-space:normal!important;overflow:visible;overflow-wrap:break-word!important;word-break:normal!important}',
'.cad-ev{margin-top:3px;cursor:pointer}',
'.cad-tab [data-tip]::after{display:none!important}',
'.cad-ev b{display:block;font-weight:700;color:#3c4a52;font-size:.95em}',
'.cad-ev span{display:block;padding:1px 3px;border-radius:2px;font-weight:600}',
'.cad-ev i{display:block;font-style:normal;font-size:.82em;font-weight:700;letter-spacing:.03em}',
'.cad-ev .dep-tag{display:none!important}',
'.cad-ev.pendente{outline:1.5px dashed #c08a2e!important;outline-offset:1px;opacity:.9}',
'.cad-ev.pendente::before{content:"\\23F3 ";font-size:.85em}',
'.cad-ev.recusado{outline:1.5px dashed #c0392b!important;outline-offset:1px}',
'body[data-tema="dark"] .cad-mes{background:#16242b;border-color:#2a3c45}',
'body[data-tema="dark"] .cad-tab th{background:#1b2c34;color:#c3d1d8;border-color:#2a3c45}',
'body[data-tema="dark"] .cad-tab td{border-color:#2a3c45}',
'body[data-tema="dark"] .cad-tab td.fora{background:#12202a}',
'body[data-tema="dark"] .cad-tab td.dom{background:#142229}',
'body[data-tema="dark"] .cad-dia{color:#e2ecf0}',
'body[data-tema="dark"] .cad-ev b{color:#c3d1d8}',
'body[data-tema="dark"] .cad-atalho{background:#1d272d;border-color:#2e3d47;color:#7fd0ea}',
'@media (min-width:821px){.sidebar{position:sticky;top:0;align-self:flex-start;height:100vh;overflow-y:auto}}',
'@media (max-width:820px){',
' .cad-livro{padding:4px;gap:10px}',
' .cad-faixa{font-size:3.4vw;padding:1.2vw 2px}',
' .cad-tab th{font-size:1.75vw;padding:.6vw 0;letter-spacing:-.02em}',
' .cad-tab td{font-size:1.75vw;height:15vw;padding:.3vw .6vw .8vw}',
' .cad-dia{font-size:2.2vw}',
' .cad-semana .cad-tab td{height:45vw}',
' .cad-ev{margin-top:.5vw}',
' .cad-tab .month-event{font-size:1.7vw!important;line-height:1.3!important;padding:.6vw .8vw!important;margin-top:.5vw;border-left-width:.6vw!important}',
' .cad-tab .month-event.s-setor,.cad-tab .month-event.s-campo,.cad-tab .month-event.s-congr{border-right-width:.8vw!important}',
' .cad-tab .month-event>b{display:block;margin:0!important}',
' .cad-tab .month-event .dep-tag{font-size:1.35vw!important;padding:0 .8vw!important}',
' .cad-tab .month-event.pendente::before{font-size:1.5vw!important}',
' .cad-atalho{font-size:11px;padding:4px 6px}',
'}'
].join('\n');document.head.appendChild(st);})();

/* ---------- v139: cooperacao dos setores no culto de doutrina (sextas-feiras) ---------- */
const COOP_INICIO='2027-01-01', COOP_SETOR_INICIO=3;

function setorCooperacao(iso){
 const ev=events.filter(function(e){return e.serie==='doutrina'&&e.date===iso&&e.cooperacao})[0];
 if(ev)return Number(ev.cooperacao);
 const dias=Math.round((new Date(iso+'T12:00')-new Date(COOP_INICIO+'T12:00'))/86400000);
 const sem=Math.floor(dias/7);
 return ((((sem+COOP_SETOR_INICIO-1)%5)+5)%5)+1;
}

function sextasDoAno(ano){
 const d=new Date(ano,0,1,12);
 while(d.getDay()!==5)d.setDate(d.getDate()+1);
 const lista=[];
 while(d.getFullYear()===ano){lista.push(isoDe(d));d.setDate(d.getDate()+7)}
 return lista;
}

function proximaSexta(){
 const d=new Date();d.setHours(12,0,0,0);
 while(d.getDay()!==5)d.setDate(d.getDate()+1);
 return isoDe(d);
}

function dataCurta(iso){return iso.slice(8,10)+'/'+iso.slice(5,7)+'/'+iso.slice(0,4)}

function abrirCooperacoes(){
 if(document.getElementById('telaCoop'))return;
 const hoje=new Date();
 let ano=hoje.getFullYear();
 if(hoje.getMonth()===11&&hoje.getDate()>=1)ano=Math.max(ano+1,2027);
 if(ano<2027)ano=2027;
 const bg=document.createElement('div');
 bg.id='telaCoop';
 bg.innerHTML='<div class="cf-card">'+
  '<div class="cf-topo"><h3>Cooperações dos setores na Sede</h3><button type="button" class="chip" id="coopX">Fechar</button></div>'+
  '<p class="coop-sub">Culto de doutrina — toda sexta-feira. Cada semana um setor coopera, em rodízio do 1 ao 5.</p>'+
  '<div class="coop-acoes"><select id="coopAno" class="select"></select>'+
  '<button type="button" class="btn primary" id="coopPdf">⬇ Baixar PDF</button></div>'+
  '<div id="coopTabela"></div></div>';
 document.body.appendChild(bg);
 const sel=document.getElementById('coopAno');
 for(let a=2027;a<=Math.max(ano,hoje.getFullYear())+2;a++)sel.innerHTML+='<option'+(a===ano?' selected':'')+'>'+a+'</option>';
 function mostrar(){document.getElementById('coopTabela').innerHTML=tabelaCooperacao(parseInt(sel.value,10))}
 sel.addEventListener('change',mostrar);
 mostrar();
 document.getElementById('coopX').onclick=function(){bg.remove()};
 bg.addEventListener('click',function(e){if(e.target===bg)bg.remove()});
 document.getElementById('coopPdf').onclick=function(){pdfCooperacao(parseInt(sel.value,10))};
 if(document.body.classList.contains('menu-aberto'))document.body.classList.remove('menu-aberto');
}

function tabelaCooperacao(ano){
 const prox=proximaSexta();
 let html='<table class="coop-tab"><thead><tr><th>DATAS</th><th>SETORES</th></tr></thead><tbody>';
 let mes=-1;
 sextasDoAno(ano).forEach(function(iso){
  const m=parseInt(iso.slice(5,7),10)-1;
  if(m!==mes){mes=m;html+='<tr class="coop-mes"><td colspan="2">'+MESES[m].toUpperCase()+'</td></tr>'}
  html+='<tr'+(iso===prox?' class="coop-prox"':'')+'><td>'+dataCurta(iso)+'</td><td>'+setorCooperacao(iso)+'</td></tr>';
 });
 return html+'</tbody></table>';
}

async function pdfCooperacao(ano){
 try{await carregarJsPDF()}catch(e){aviso('Sem internet para gerar o PDF. Tente de novo.');return}
 const {jsPDF}=window.jspdf;
 const doc=new jsPDF({unit:'mm',format:'a4'});
 const prox=proximaSexta();
 const sextas=sextasDoAno(ano);
 const metades=[sextas.filter(function(s){return parseInt(s.slice(5,7),10)<=6}),
                sextas.filter(function(s){return parseInt(s.slice(5,7),10)>6})];
 const X=25,L=160,MEIO=X+L/2,H=6.4;
 metades.forEach(function(lista,pg){
  if(pg)doc.addPage();
  try{
   const img=document.querySelector('.brand img');
   if(img&&img.src){const h=24,w=h*(img.naturalWidth||16)/(img.naturalHeight||9);doc.addImage(img.src,'PNG',105-w/2,10,w,h)}
  }catch(e){}
  doc.setFont('helvetica','bold');doc.setFontSize(15);doc.setTextColor(0);
  doc.text('COOPERAÇÕES DOS SETORES NA SEDE',105,44,{align:'center'});
  doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(80);
  doc.text('Culto de doutrina — sextas-feiras — '+(pg?'julho a dezembro':'janeiro a junho')+' de '+ano,105,50,{align:'center'});
  let y=58;
  doc.setTextColor(0);doc.setFont('helvetica','normal');doc.setFontSize(10);
  doc.text('DATAS',X+L/4,y,{align:'center'});doc.text('SETORES',MEIO+L/4,y,{align:'center'});
  y+=2;
  let mes=-1;
  doc.setDrawColor(0);doc.setLineWidth(0.25);
  lista.forEach(function(iso){
   const m=parseInt(iso.slice(5,7),10)-1;
   if(m!==mes){
    mes=m;
    doc.setFillColor(0,0,0);doc.rect(X,y,L,5,'F');
    doc.setTextColor(255);doc.setFont('helvetica','bold');doc.setFontSize(8);
    doc.text(MESES[m].toUpperCase(),105,y+3.6,{align:'center'});
    y+=5;
   }
   if(iso===prox){doc.setFillColor(255,242,0);doc.rect(X,y,L,H,'F')}
   doc.rect(X,y,L/2,H);doc.rect(MEIO,y,L/2,H);
   doc.setTextColor(0);doc.setFont('helvetica',iso===prox?'bold':'normal');doc.setFontSize(10.5);
   doc.text(dataCurta(iso).slice(0,5)+(iso.slice(5,10)==='01-01'?'/'+ano:''),X+L/4,y+4.5,{align:'center'});
   doc.setFont('helvetica','bold');
   doc.text(String(setorCooperacao(iso)),MEIO+L/4,y+4.5,{align:'center'});
   y+=H;
  });
  doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(130);
  doc.text('IEADESGA | Secretaria Geral | gerado em '+new Date().toLocaleDateString('pt-BR'),105,288,{align:'center'});
 });
 doc.save('Cooperacoes-Setores-Sede-'+ano+'.pdf');
 aviso('Documento salvo na pasta Downloads.','info');
}

(function ligarCooperacoes(){
 try{
  const nav=document.querySelector('.sidebar .nav');
  if(nav&&!document.getElementById('navCoop')){
   const b=document.createElement('button');
   b.id='navCoop';b.type='button';b.textContent='🤝 Cooperações dos setores';
   b.onclick=abrirCooperacoes;
   nav.appendChild(b);
  }
 }catch(e){console.log('cooperacoes:',e.message)}
})();

(function(){var st=document.createElement('style');st.textContent=[
'#telaCoop{position:fixed;inset:0;z-index:9300;background:rgba(8,16,21,.72);display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow-y:auto}',
'#telaCoop .cf-card{background:#fff;color:#1f2933;width:100%;max-width:460px;border-radius:12px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.32);margin:auto}',
'#telaCoop .cf-topo{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}',
'#telaCoop h3{margin:0;font-size:16px;color:#0b4f6c}',
'#telaCoop .coop-sub{font-size:12px;color:#6b7280;margin:0 0 12px;line-height:1.45}',
'#telaCoop .coop-acoes{display:flex;gap:8px;margin-bottom:12px}',
'#telaCoop .coop-acoes .select{flex:0 0 96px}',
'.coop-tab{width:100%;border-collapse:collapse;font-size:14px}',
'.coop-tab th{font-weight:600;font-size:12px;padding:4px;color:#16303c}',
'.coop-tab td{border:1px solid #16303c;text-align:center;padding:5px 4px}',
'.coop-tab td+td{font-weight:700}',
'.coop-tab tr.coop-mes td{background:#000;color:#fff;font-size:10.5px;font-weight:700;letter-spacing:.12em;padding:3px}',
'.coop-tab tr.coop-prox td{background:#fff200;font-weight:700}',
'body[data-tema="dark"] #telaCoop .cf-card{background:#18232a;color:#e6edf0}',
'body[data-tema="dark"] #telaCoop h3{color:#7fd4e8}',
'body[data-tema="dark"] .coop-tab th{color:#c3d1d8}',
'body[data-tema="dark"] .coop-tab td{border-color:#4a5d66}',
'body[data-tema="dark"] .coop-tab tr.coop-prox td{color:#000}'
].join('\n');document.head.appendChild(st);})();

/* ---------- v142: titulo e barra de botoes ficam fixos no topo ao rolar (computador) ---------- */
function montarCabecalhoFixo(){
 if(document.getElementById('cabecalhoFixo'))return;
 const top=document.querySelector('.main>.top'), bar=document.querySelector('.main>.toolbar');
 if(!top||!bar)return;
 const cx=document.createElement('div');
 cx.id='cabecalhoFixo';
 top.parentNode.insertBefore(cx,top);
 cx.appendChild(top);cx.appendChild(bar);
}
montarCabecalhoFixo();
setTimeout(montarCabecalhoFixo,500);
(function(){var st=document.createElement('style');st.textContent=[
'@media (min-width:821px){',
' .main{overflow:visible!important}',
' #cabecalhoFixo{position:sticky;top:0;z-index:50;background:var(--bg);margin:-60px -24px 0;padding:60px 24px 2px}',
' #cabecalhoFixo .top{margin-bottom:12px}',
' #cabecalhoFixo .toolbar{margin-bottom:10px;box-shadow:0 6px 14px rgba(11,45,61,.07)}',
'}'
].join('\n');document.head.appendChild(st);})();

/* ---------- v143: no celular, ao rolar, a barra fixa vira uma linha compacta ---------- */
(function ligarCabecalhoCompacto(){
 let compacto=false, pend=false;
 function mesNaTela(cab){
  const meses=document.querySelectorAll('.cad-livro .cad-mes .cad-faixa');
  if(!meses.length)return '';
  const limite=cab.getBoundingClientRect().bottom+8;
  let txt='';
  for(let i=0;i<meses.length;i++){
   if(meses[i].getBoundingClientRect().top<=limite)txt=meses[i].textContent;else break;
  }
  if(!txt)txt=meses[0].textContent;
  txt=txt.toLowerCase().replace(' de ',' ');
  return txt.charAt(0).toUpperCase()+txt.slice(1);
 }
 function atualizar(){
  pend=false;
  const cab=document.getElementById('cabecalhoFixo');
  if(!cab)return;
  const y=window.pageYOffset;
  if(!compacto&&y>160)compacto=true;
  else if(compacto&&y<40)compacto=false;
  cab.classList.toggle('compacto',compacto);
  let rot=document.getElementById('mesFixo');
  const bar=cab.querySelector('.toolbar');
  if(!rot&&bar){rot=document.createElement('span');rot.id='mesFixo';bar.appendChild(rot)}
  if(rot)rot.textContent=compacto?mesNaTela(cab):'';
 }
 window.addEventListener('scroll',function(){if(!pend){pend=true;requestAnimationFrame(atualizar)}},{passive:true});
 window.addEventListener('resize',atualizar);
})();
(function(){var st=document.createElement('style');st.textContent=[
'#mesFixo{display:none}',
'@media (max-width:820px){',
' #cabecalhoFixo{position:sticky;top:0;z-index:50;background:var(--bg);margin:-60px -8px 0;padding:60px 8px 1px}',
' #cabecalhoFixo.compacto{padding-top:56px;box-shadow:0 6px 12px rgba(11,45,61,.10)}',
' #cabecalhoFixo.compacto .top{display:none!important}',
' #cabecalhoFixo.compacto .toolbar{flex-wrap:nowrap!important;margin-bottom:6px!important;padding:6px 8px!important}',
' #cabecalhoFixo.compacto .toolbar>*:not([onclick^="moveWeek"]):not([onclick^="goToday"]):not(#anoFiltro):not(#mesFixo){display:none!important}',
' #cabecalhoFixo.compacto #mesFixo{display:block;margin-left:auto;font-weight:700;font-size:14px;color:#0b4f6c;white-space:nowrap}',
' body[data-tema="dark"] #cabecalhoFixo.compacto #mesFixo{color:#7fd0ea}',
'}'
].join('\n');document.head.appendChild(st);})();

/* ---------- v144: faixa fixa transparente; so os elementos ficam visiveis ---------- */
(function(){var st=document.createElement('style');st.textContent=[
'#cabecalhoFixo{background:transparent!important;box-shadow:none!important;pointer-events:none}',
'#cabecalhoFixo .top>*,#cabecalhoFixo .toolbar{pointer-events:auto}',
'#cabecalhoFixo .top h1{text-shadow:0 0 4px var(--bg),0 0 10px var(--bg),0 0 16px var(--bg)}',
'#cabecalhoFixo .title p{text-shadow:0 0 4px var(--bg),0 0 8px var(--bg)}',
'#cabecalhoFixo .toolbar{box-shadow:0 6px 18px rgba(11,45,61,.16)!important}'
].join('\n');document.head.appendChild(st);})();

window.abrirDiagnostico=abrirDiagnostico;
iniciarNuvem();
