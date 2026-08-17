// Beast-System-3-Activation/src/activation-kernel.ts

import { CivicGraphRuntime } from "../CivicGraph/civicgraph-runtime";
import { CivicGraphEventEmitter } from "../CivicGraph/civicgraph-events";
import { CivicGraphMinistryMap } from "../CivicGraph/civicgraph-ministry-map";
import { CivicGraphPathways } from "../CivicGraph/civicgraph-pathways";
import { CivicGraphGovernanceResolver } from "../CivicGraph/civicgraph-governance";
import { CivicGraphWorkflowRouter } from "../CivicGraph/civicgraph-workflow-router";
import { CivicGraphOrchestrator } from "../CivicGraph/civicgraph-orchestrator";

import { SIK3Kernel } from "../SIK3/sik3-kernel";
import { SIK3AttestationEngine } from "../SIK3/sik3-attestation";
import { SIK3IdentityLedger } from "../SIK3/sik3-ledger";
import { SIK3IdentityLineageEngine } from "../SIK3/sik3-lineage";
import { SIK3AuthorityEngine } from "../SIK3/sik3-authority";
import { SIK3ComplianceEngine } from "../SIK3/sik3-compliance";
import { SIK3IdentityOrchestrator } from "../SIK3/sik3-orchestrator";

import { ConstitutionEngine } from "../Constitution/constitution-engine";
import { ResolutionEngine } from "../Resolution/resolution-engine";
import { MunicipalOrchestrator } from "../Municipal/municipal-orchestrator";
import { LUCRGovernanceEngine } from "../LUCR/lucr-governance-engine";

import { BeastGlobalOrchestrator } from "../Global/beast-global-orchestrator";

export interface ActivationResult {
  status: string;
  modules: string[];
  timestamp: string;
}

export class BeastActivationKernel {
  public activate(): ActivationResult {
    // --- CivicGraph subsystem ---
    const graph = new CivicGraphRuntime();
    const events = new CivicGraphEventEmitter();
    const ministries = new CivicGraphMinistryMap();
    const pathways = new CivicGraphPathways();
    const governance = new CivicGraphGovernanceResolver();
    const workflowRouter = new CivicGraphWorkflowRouter(graph, ministries, governance);
    const civicOrchestrator = new CivicGraphOrchestrator(
      graph,
      events,
      ministries,
      pathways,
      governance,
      workflowRouter
    );

    // --- SIK‑3 subsystem ---
    const sik3Kernel = new SIK3Kernel();
    const sik3Attestation = new SIK3AttestationEngine(sik3Kernel);
    const sik3Ledger = new SIK3IdentityLedger();
    const sik3Lineage = new SIK3IdentityLineageEngine();
    const sik3Authority = new SIK3AuthorityEngine(sik3Lineage);
    const sik3Compliance = new SIK3ComplianceEngine();
    const sik3Orchestrator = new SIK3IdentityOrchestrator(
      sik3Kernel,
      sik3Attestation,
      sik3Ledger,
      sik3Lineage,
      sik3Authority,
      sik3Compliance
    );

    // --- Governance subsystem ---
    const constitution = new ConstitutionEngine();
    const resolution = new ResolutionEngine();
    const municipal = new MunicipalOrchestrator(workflowRouter, ministries, resolution);
    const lucr = new LUCRGovernanceEngine();

    // --- Global Orchestrator ---
    const global = new BeastGlobalOrchestrator(
      civicOrchestrator,
      sik3Orchestrator,
      constitution,
      resolution,
      municipal,
      lucr
    );

    return {
      status: "Beast System 3.0 Activated",
      modules: [
        "CivicGraph",
        "SIK‑3",
        "Constitution",
        "Resolution",
        "Municipal",
        "LUCR",
        "Global Orchestrator"
      ],
      timestamp: new Date().toISOString(),
    };
  }
}

// Wiring function
export function createActivationKernel(): BeastActivationKernel {
  return new BeastActivationKernel();
}
