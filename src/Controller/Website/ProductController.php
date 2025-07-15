<?php

namespace JUMBO\Controller\Website;

use Sensio\Bundle\FrameworkExtraBundle\Configuration\Cache;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * @Route(
 *      schemes         = {"http|https"}
 * )
 * @Cache(
 *      maxage          = "0",
 *      smaxage         = "0",
 *      expires         = "now",
 *      public          = false
 * )
 */
class ProductController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/products/{slug}",
     *      name          = "products",
     *      methods       = {"GET"}
     * )
     */
    public function products(Request $request)
    {
        $slug = $request->get('slug');

        $penitentiaries = [
            [
                'slug' => 'penit-valentim-alves-da-silva-app',
                'name' => 'Penit. “Valentim Alves da Silva” + APP',
                'city' => 'Álvaro de Carvalho'
            ],
            [
                'slug' => 'penit-i-rodrigo-dos-santos-freitas',
                'name' => 'Penit. I “Rodrigo dos Santos Freitas”',
                'city' => 'Balbinos'
            ],
            [
                'slug' => 'penit-bruno-luiz-airoldi-leite',
                'name' => 'Penit. “Bruno Luiz Airoldi Leite”',
                'city' => 'Caiuá'
            ],
            [
                'slug' => 'penit-asp-adriano-aparecido-de-pieri',
                'name' => 'Penit. “ASP Adriano Aparecido de Pieri”',
                'city' => 'Dracena'
            ],

            [
                'slug' => 'penit-aevp-cristiano-oliveira',
                'name' => 'Penit. “AEVP Cristiano Oliveira”',
                'city' => 'Flórida Paulista'
            ],
            [
                'slug' => 'penit-i-prsa-pc',
                'name' => 'Penit. I + PRSA + PC',
                'city' => 'Gália'
            ],
            [
                'slug' => 'penit-ii-odete-leite-de-campos-critter-rsa',
                'name' => 'Penit. II “Odete Leite de Campos Critter” RSA',
                'city' => 'Hortolândia'
            ],
            [
                'slug' => 'penit-orlando-brando-filinto-app',
                'name' => 'Penit. “Orlando Brando Filinto” + APP',
                'city' => 'Iaras'
            ],
            [
                'slug' => 'penit-i-vereador-frederico-geometti',
                'name' => 'Penit. I “Vereador Frederico Geometti”',
                'city' => 'Lavínia'
            ],
            [
                'slug' => 'penit-compacta-joao-augustinho-panucci',
                'name' => 'Penit. Compacta “João Augustinho Panucci”',
                'city' => 'Marabá Paulista'
            ],
        ];

        $name = null;
        $city = null;

        foreach ($penitentiaries as $key => $penitentiary) {
            if($slug == $penitentiary['slug'])
            {
                $name = $penitentiary['name'];
                $city = $penitentiary['city'];
            }
        }

        $this->data['name'] = $name;
        $this->data['city'] = $city;

        return $this->renderJUMBO('pages/product/product.html.twig');
    }
}
