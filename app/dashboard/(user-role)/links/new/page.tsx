import BackButton from "@/components/BackButton";
import Container from "@/components/Container";
import NewLinkForm from "@/components/features/new-link/NewLinkForm";
import PageHeader from "@/components/PageHeader";

function NewLinkPage() {
  return (
    <Container>
      <PageHeader title="Create new link">
        <BackButton href="/dashboard/links" label="Back to list" />
      </PageHeader>
      <div className="bg-white rounded-md p-10 mt-15">
        <NewLinkForm />
      </div>
    </Container>
  );
}

export default NewLinkPage;
