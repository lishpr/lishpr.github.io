---
title: Taking a Stab at the Oracle Problem for Reliability
date: "2026-12-06"
category: Engineering
collapsed: true
---

The failures of distributed systems stems from the interaction between components. Engineers, in general, write great tests on individual components, but the system as a whole has more unpredictable behaviors due to drift over time. And this is yet another challenging aspect of building with AI. Now we get disproportionately more code to manage and maintain, knowing the correctness of the system becomes increasingly harder.

Therefore, a systematic approach to detect the failures of the system as a whole would be valuable. For most businesses, this is an issue easier said than done, because we lack monitorable business requirements: we may monitor health and traffic, but nothing dictates the system’s *correctness*. In many cases, infrastructure teams (myself included) build grand observability systems that are skeletons, lacking the flesh of actual business requirements.

This is an oracle problem. When engineers and product managers approach a new feature, they often focus on the process and steps that they need to carry out during implementation. And nothing defines what the state should be at any point in time. Yes, again, we can have tests and assertions, but without a clear oracle, we cannot guarantee that the system behaves correctly as a whole with time passing.

A methodology to find the oracle that define the system’s correctness over time is crucial. To achieve that, instead of services, it should examine user workflows that cross service boundaries. And the resulting oracle should be granular, so that it can be turned into checks in code effectively. And it should be derived directly from code and be cross-validated with documentation. The produced oracle also helps AI capture tacit business knowledge, further assisting development. This methodology stays true, while the oracle evolves with the system.

With a well-defined oracle, we can incorporate it into various stages of the development lifecycle, filling the flesh of business requirements into the skeleton of the existing monitoring and observability systems. And some testing ideas become concrete and actionable. To name one example, probe testing benefits greatly from a better oracle. Probes only become actionable when the oracle defines the expected behavior at each stage. Otherwise, like many other monitoring tools, only superficial health-related errors are detected.

Eventually, this methodology helps the business grow into a more comprehensive reliability strategy.
