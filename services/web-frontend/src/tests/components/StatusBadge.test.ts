import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/svelte";
import StatusBadge from "$lib/components/StatusBadge.svelte";
import { ApprovalStatus } from "$lib/types/common";

describe("StatusBadge", () => {
	it("renders Pending status with German label", () => {
		render(StatusBadge, { props: { status: ApprovalStatus.Pending } });
		expect(screen.getByText("Ausstehend")).toBeInTheDocument();
	});

	it("renders Approved status with German label", () => {
		render(StatusBadge, { props: { status: ApprovalStatus.Approved } });
		expect(screen.getByText("Genehmigt")).toBeInTheDocument();
	});

	it("renders Rejected status with German label", () => {
		render(StatusBadge, { props: { status: ApprovalStatus.Rejected } });
		expect(screen.getByText("Abgelehnt")).toBeInTheDocument();
	});

	it("renders Expired status with German label", () => {
		render(StatusBadge, { props: { status: ApprovalStatus.Expired } });
		expect(screen.getByText("Abgelaufen")).toBeInTheDocument();
	});

	it("renders unknown status as-is", () => {
		render(StatusBadge, { props: { status: "Unknown" } });
		expect(screen.getByText("Unknown")).toBeInTheDocument();
	});
});
