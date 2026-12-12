import { Button } from "@/components/ui/button";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import Footer from "@/features/footer";
export function LoginCard() {
  return (
    <div className="sticky top-18 mt-18 mb-1 hidden h-fit w-84.25 lg:block">
      <div className="rounded-2xl border border-border bg-muted/50 px-6 pt-8 pb-7 text-center dark:bg-muted">
        <p className="font-bold text-xl">
          Log in or sign up for {siteConfig.name}
        </p>
        <p className="pt-3 text-muted-foreground dark:text-more-muted-foreground">
          See what people are talking about and join the conversation.
        </p>
        <Button
          className="fontsemibold relative my-6 w-full bg-background"
          nativeButton={false}
          render={<Link href="/login" />}
          size="xl"
          variant={"headless"}
        >
          Continue with Username
        </Button>
        <Link
          className="text-muted-foreground dark:text-more-muted-foreground"
          href="/signup"
        >
          Create new accout instead
        </Link>
      </div>
      <Footer />
    </div>
  );
}
