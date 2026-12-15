# Site web pour l'association chrétienne Foni'Yehoshoa

## Site disponible >>>[ICI](https://foniyehoshoa.org)<<<

## Guide pour modifier le site sans être développeur

> [!NOTE]
> Ce guide explique comment modifier les informations et les textes du site depuis un navigateur, sans installer de logiciel et sans connaissance technique.

> [!IMPORTANT]
> Avant de commencer, vous devez avoir un compte GitHub et l'autorisation de modifier le projet. Si vous ne voyez pas le bouton de modification décrit plus bas, demandez l'accès à la personne qui gère le site.

### Ce que vous pouvez modifier

| Ce que vous voulez changer | Fichier à ouvrir |
| --- | --- |
| Les informations pratiques (contact, réseaux sociaux, partenaires, etc.) | [`src/content/site.json`](src/content/site.json) |
| Les textes affichés en français | [`src/locales/fr.json`](src/locales/fr.json) |
| Les textes affichés en malagasy | [`src/locales/mg.json`](src/locales/mg.json) |

> [!TIP]
> Pour les images, la mise en page ou l'ajout d'une nouvelle section, demandez l'aide de la personne qui gère le site. Ce guide concerne uniquement les informations et les textes.

### Modifier un texte, étape par étape

#### 1. Ouvrir le projet sur GitHub

Dans votre navigateur, ouvrez la page du projet :

<https://github.com/DevFoYehoshoua/fonyehoshoua>

Connectez-vous à votre compte GitHub si ce n'est pas déjà fait.

#### 2. Ouvrir le bon fichier

Cliquez sur le dossier puis sur le fichier indiqué dans le tableau ci-dessus :

- pour les informations pratiques : `src` puis `content` puis `site.json` ;
- pour les textes en français : `src` puis `locales` puis `fr.json` ;
- pour les textes en malgache : `src` puis `locales` puis `mg.json`.

#### 3. Passer en mode modification

En haut à droite du fichier, cliquez sur l'icône en forme de crayon (le bouton s'appelle « Modifier ce fichier » ou « Edit this file »).

Le texte du fichier s'ouvre alors dans une zone de modification.

#### 4. Modifier uniquement le texte souhaité

Chaque ligne ressemble à ceci :

```json
"title": "Nos objectifs",
```

- la partie avant les deux-points (`"title"`) est le nom de l'information : **ne la modifiez pas** ;
- seule la partie entre guillemets après les deux-points (`"Nos objectifs"`) doit être modifiée.

Par exemple, pour remplacer « Nos objectifs » par « Nos buts », vous obtenez :

```json
"title": "Nos buts",
```

#### 5. Vérifier avant d'enregistrer

Avant de valider, vérifiez que :

- vous n'avez modifié que le texte souhaité ;
- les guillemets autour du texte sont toujours présents ;
- la virgule à la fin de la ligne est toujours là ;
- vous n'avez pas supprimé d'accolade `{` ou `}` ;
- les éléments entre accolades comme `{ordre}` n'ont pas été modifiés ;
- les balises comme `<b>` ou `<br />`, si vous en voyez, ont été conservées ;
- le texte reste sur une seule ligne, sans retour à la ligne à l'intérieur des guillemets.

#### 6. Enregistrer la modification

Cliquez sur le bouton vert « Commit changes... » (ou « Valider les modifications... »).

Dans la petite fenêtre qui s'ouvre :

1. écrivez une phrase courte qui explique votre changement, par exemple `Mise à jour du texte d'accueil` ;
2. choisissez l'option « Commit directly to the master branch » (enregistrer directement sur la branche `master`) ;
3. cliquez sur le bouton vert « Commit changes ».

> [!WARNING]
> Si l'option « Commit directly to the master branch » n'apparaît pas, ne créez pas de nouvelle branche. Contactez la personne qui gère le site pour obtenir l'accès nécessaire.

#### 7. Attendre la mise en ligne

La mise à jour du site est automatique. Comptez environ 2 à 3 minutes, parfois jusqu'à 10 minutes.

Pour vérifier le résultat :

1. ouvrez <https://foniyehoshoa.org> ;
2. rechargez la page en appuyant sur `Ctrl` + `F5` (ou `Cmd` + `Shift` + `R` sur Mac) ;
3. vérifiez que votre modification apparaît bien.

> [!NOTE]
> Si vous avez modifié le fichier français, la modification apparaît sur la version française du site. Si vous avez modifié le fichier malgache, elle apparaît sur la version malgache.

### Les règles à retenir

- **Modifiez uniquement le texte entre guillemets.** Ne changez pas les noms des informations ni l'organisation du fichier.
- **Ne supprimez pas les virgules, les guillemets, les deux-points, les accolades ni les crochets.**
- **Ne modifiez pas les mots entre accolades**, comme `{ordre}` : le site les remplace automatiquement.
- **Ne renommez pas les fichiers et ne déplacez pas les dossiers.**
- **Faites une modification à la fois** et vérifiez le résultat sur le site avant d'en faire une autre.
- **N'utilisez pas de guillemets courbes** comme `“ ”` dans le texte : utilisez des guillemets droits `"` pour encadrer le texte et des apostrophes simples `'` à l'intérieur.

### En cas d'erreur

- **Avant d'avoir cliqué sur « Commit changes »** : quittez la page sans enregistrer, puis recommencez l'étape 2.
- **Après avoir enregistré une erreur** : ne paniquez pas et ne faites pas d'autres modifications. Contactez la personne qui gère le site en indiquant le nom du fichier modifié, la date et ce que vous vouliez changer. GitHub conserve l'historique et permet de revenir à la version précédente.

---

### Le site est cassé!? Pas de panique

Cette procédure explique comment annuler une modification qui a cassé le site depuis GitHub, dans un navigateur, sans installer de logiciel.

#### Comprendre les mots utilisés

| Mot affiché dans GitHub | Ce que cela veut dire |
| --- | --- |
| **Dépôt** | Le dossier du site sur GitHub. |
| **Modification** ou **commit** | Une modification enregistrée. |
| **`master`** | La version principale du projet. Chaque modification enregistrée sur `master` déclenche la mise en ligne automatique du site. |
| **Revert** | Annuler les changements d'une modification. GitHub crée une nouvelle modification qui fait l'inverse de la précédente. L'ancienne reste dans l'historique. |
| **Pull request** | Une demande d'application d'une modification. Un revert créé depuis GitHub doit être fusionné pour prendre effet. |
| **Merge** ou **fusionner** | Valider et appliquer une pull request sur `master`. |

> [!IMPORTANT]
> Un revert n'est actif qu'après la fusion de la pull request. Tant que la pull request n'est pas fusionnée, le site reste dans son état précédent.

#### Choisir la procédure

| Situation | Procédure à suivre |
| --- | --- |
| La modification a été enregistrée directement sur `master` avec « Commit changes » | Suivez la partie A ci-dessous. |
| La modification vient d'une pull request fusionnée, ou son titre commence par `Merge pull request` | Suivez la partie B ci-dessous. |

#### Avant de commencer

- Connectez-vous à votre compte GitHub.
- Utilisez un ordinateur et un navigateur.
- Votre compte doit avoir les droits de modification sur le dépôt.
- Faites un seul revert à la fois.
- Si plusieurs modifications sont à annuler, commencez par la plus récente, puis recommencez la procédure pour la suivante.

#### Partie A. Annuler une modification enregistrée directement sur `master`

##### Étape 1 : ouvrir la liste des modifications

Ouvrez cette adresse dans votre navigateur :

<https://github.com/DevFoYehoshoua/fonyehoshoua/commits/master>

Vous voyez une liste de lignes. Chaque ligne correspond à une modification enregistrée. La plus récente se trouve en haut de la liste.

##### Étape 2 : ouvrir la modification à annuler

1. Lisez les titres des lignes à partir du haut.
2. Repérez la modification qui a cassé le site.
3. Cliquez sur le titre de cette modification.

Vous arrivez sur la page de détail de la modification. Elle affiche les fichiers modifiés : les lignes supprimées apparaissent en rouge et les lignes ajoutées en vert.

##### Étape 3 : lancer le revert

1. En haut à droite de la page, cliquez sur le bouton « Revert ».
2. Si le bouton n'est pas visible, cliquez sur le bouton « ... » puis sur « Revert ».
3. Si « Revert » n'apparaît ni sur la page ni dans le menu « ... », allez à la section « Si un bouton ou une page ne correspond pas » plus bas.

##### Étape 4 : créer la pull request de revert

GitHub ouvre une page de création de pull request.

1. Vérifiez que le titre commence par `Revert`. Exemple : `Revert "Mise à jour du texte d'accueil"`.
2. Vérifiez que la destination est bien `master` (indication « base: master » ou « merge into master »).
3. Ne modifiez pas les autres réglages.
4. Si le bouton vert « Create pull request » est affiché, cliquez dessus.

Vous arrivez sur la page de la pull request de revert.

##### Étape 5 : fusionner la pull request de revert

1. Sur cette page, descendez en bas et cliquez sur le bouton vert « Merge pull request ».
2. GitHub affiche un bouton « Confirm merge ». Cliquez dessus.
3. Attendez que le libellé violet « Merged » apparaisse. La pull request est alors fusionnée.

> [!WARNING]
> Ne cliquez pas sur « Close pull request ». Ce bouton ferme la demande sans appliquer le revert.

##### Étape 6 : vérifier la mise en ligne

1. Attendez 2 à 3 minutes, parfois jusqu'à 10 minutes.
2. Ouvrez <https://foniyehoshoa.org>.
3. Rechargez la page avec `Ctrl` + `F5` sur Windows, ou `Cmd` + `Shift` + `R` sur Mac.
4. Vérifiez que le site s'affiche et que la modification fautive n'apparaît plus.

##### Étape 7 : vérifier que le revert est bien enregistré

Retournez sur <https://github.com/DevFoYehoshoua/fonyehoshoua/commits/master>.

Une modification récente contenant le mot `Revert` doit apparaître en haut de la liste.

#### Partie B. Annuler une pull request fusionnée

##### Étape 1 : ouvrir la liste des pull requests

Ouvrez cette adresse :

<https://github.com/DevFoYehoshoua/fonyehoshoua/pulls>

##### Étape 2 : afficher les pull requests fusionnées

1. Cliquez sur l'onglet « Closed » en haut de la liste.
2. Dans la liste, repérez la pull request qui a cassé le site. Son titre ressemble à `Merge pull request #...`.

##### Étape 3 : ouvrir la pull request

Cliquez sur le titre de la pull request. Vous arrivez sur sa page de discussion.

##### Étape 4 : lancer le revert

1. Descendez tout en bas de la page.
2. Cliquez sur le bouton « Revert ».
3. Si le bouton n'est pas visible, allez à la section « Si un bouton ou une page ne correspond pas » plus bas.

GitHub ouvre une page de création de pull request de revert.

##### Étape 5 : créer la pull request de revert

1. Vérifiez que le titre commence par `Revert`.
2. Vérifiez que la destination est bien `master` (« base: master » ou « merge into master »).
3. Ne modifiez pas les autres réglages.
4. Si le bouton vert « Create pull request » est affiché, cliquez dessus.

##### Étape 6 : fusionner la pull request de revert

1. Sur la page de la nouvelle pull request, descendez en bas et cliquez sur le bouton vert « Merge pull request ».
2. Cliquez sur « Confirm merge ».
3. Attendez que le libellé violet « Merged » apparaisse.

##### Étape 7 : vérifier la mise en ligne

1. Attendez 2 à 3 minutes, parfois jusqu'à 10 minutes.
2. Ouvrez <https://foniyehoshoa.org>.
3. Rechargez la page avec `Ctrl` + `F5` sur Windows, ou `Cmd` + `Shift` + `R` sur Mac.
4. Vérifiez que le site fonctionne à nouveau.

#### Si un bouton ou une page ne correspond pas

| Ce que vous voyez | Ce qu'il faut faire |
| --- | --- |
| Pas de bouton « Revert » | Le compte n'a probablement pas les droits de modification. Demandez les droits à l'administrateur du dépôt. |
| Un message indiquant un conflit (« conflict », « cannot be automatically merged ») | Ne fusionnez pas la pull request. Notez l'adresse de la page et contactez la personne qui gère le site. |
| Après la fusion, la pull request n'affiche pas « Merged » | La fusion n'a pas été enregistrée. Recommencez l'étape de fusion. |
| Le site est encore cassé après 10 minutes | Vérifiez qu'une modification récente contenant `Revert` apparaît en haut de la page des commits. Si elle apparaît, contactez la personne qui gère le site avec son titre et son heure. |
| Le site fonctionne dans une fenêtre de navigation privée mais pas dans votre navigateur | Videz le cache du navigateur ou rechargez la page avec `Ctrl` + `F5` (`Cmd` + `Shift` + `R` sur Mac). |

