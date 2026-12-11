import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Badge,
  Button,
  Checkbox,
  Chip,
  EmptyState,
  Field,
  FilterBar,
  FormActions,
  LinkButton,
  List,
  ListItem,
  Notice,
  PageHead,
  Section,
  Segmented,
  Sheet,
  Switch,
  Tabs,
  Toast,
} from '../src/index';

function Example() {
  const [tab, setTab] = useState<'all' | 'fav'>('all');
  const [origin, setOrigin] = useState<'mine' | 'shared'>('mine');
  const [only, setOnly] = useState(true);
  const [on, setOn] = useState(true);
  const [chip, setChip] = useState(true);
  const [sheet, setSheet] = useState(false);
  return (
    <>
      <header className="topbar">
        <strong>Ejemplo</strong>
        <Button variant="on-primary">Ajustes</Button>
      </header>
      <main className="page">
        <PageHead title="Catálogo de la capa 2" actions={<Button onClick={() => setSheet(true)}>Nuevo</Button>}>
          <FilterBar label="Filtros">
            <input type="search" aria-label="Buscar" placeholder="Buscar" />
            <Checkbox label="Solo los disponibles" checked={only} onChange={setOnly} />
            <Tabs
              label="Vista"
              value={tab}
              onChange={setTab}
              items={[
                { value: 'all', label: 'Todos' },
                { value: 'fav', label: 'Favoritos' },
              ]}
            />
          </FilterBar>
        </PageHead>

        <Section id="botones" title="Botones">
          <div className="row">
            <Button>Normal</Button>
            <Button variant="danger">Peligro</Button>
            <Button variant="compact">Compacto</Button>
            <Button disabled>Desactivado</Button>
            <Button variant="icon" label="Cerrar">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </Button>
            <LinkButton>Botón de enlace</LinkButton>
          </div>
        </Section>

        <Section id="campos" title="Campos">
          <Field label="Nombre" help="Como lo verán los demás.">
            <input defaultValue="Ana" />
          </Field>
          <Field label="Correo" error="Escribe un correo.">
            <input />
          </Field>
          <Switch label="Interruptor" checked={on} onChange={setOn} />
          <FormActions variant="inline" submitLabel="Guardar" cancelLabel="Cancelar" onCancel={() => undefined} onSubmit={() => undefined} />
        </Section>

        <h2>Lista con etiquetas</h2>
        <List>
          <ListItem>
            Elemento <Badge>Normal</Badge>
          </ListItem>
          <ListItem highlight>
            Destacado <Badge tone="success">Hecho</Badge>
          </ListItem>
          <ListItem>
            Vencido <Badge tone="danger">Caducado</Badge>
          </ListItem>
        </List>

        <h2>Chips y control segmentado</h2>
        <ul className="chips">
          <li>
            <Chip pressed={chip} onClick={() => setChip(!chip)}>
              Activo
            </Chip>
          </li>
        </ul>
        <Segmented
          label="Origen"
          value={origin}
          onChange={setOrigin}
          items={[
            { value: 'mine', label: 'Mías' },
            { value: 'shared', label: 'Compartidas' },
          ]}
        />

        <h2>Avisos</h2>
        <Notice>Aviso: revisa los datos.</Notice>
        <Notice tone="danger" onClose={() => undefined} closeLabel="Entendido">
          No se pudo guardar.
        </Notice>
        <Notice tone="info">Hay una versión nueva.</Notice>
        <EmptyState title="No hay nada todavía">Añade el primero con «Nuevo».</EmptyState>
      </main>
      <Toast action={<Button variant="compact">Deshacer</Button>}>Elemento borrado</Toast>
      <Sheet open={sheet} onClose={() => setSheet(false)} title="Nuevo elemento">
        <Field label="Nombre">
          <input />
        </Field>
        <FormActions submitLabel="Crear" cancelLabel="Cancelar" onCancel={() => setSheet(false)} onSubmit={() => setSheet(false)} />
      </Sheet>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Example />
  </StrictMode>,
);
