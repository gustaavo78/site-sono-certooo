export default function Footer() {
    return (
      <footer className="w-full border-t border-border/40 mt-20">
        <div className="container mx-auto py-6 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Sono Sereno. Todos os direitos reservados.</p>
        </div>
      </footer>
    );
  }
  